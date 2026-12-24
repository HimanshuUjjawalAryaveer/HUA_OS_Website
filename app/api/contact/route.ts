import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 12 * 1024;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ALLOWED_TOPICS = new Set([
  "General question",
  "Technical question",
  "Bug report",
  "Contribution",
  "Collaboration",
  "Other",
]);

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  topic?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
  turnstileToken?: unknown;
};

type RateLimitEntry = { count: number; windowStartedAt: number };
const rateLimitStore = new Map<string, RateLimitEntry>();

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\u0000/g, "").trim().slice(0, maxLength);
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character] ?? character;
  });
}

function isValidEmail(value: string): boolean {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function getClientIp(request: Request): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    ""
  );
}

function isRateLimited(ip: string): boolean {
  if (!ip) return false;
  const now = Date.now();

  if (rateLimitStore.size > 3000) {
    for (const [storedIp, entry] of rateLimitStore) {
      if (now - entry.windowStartedAt >= RATE_LIMIT_WINDOW_MS) rateLimitStore.delete(storedIp);
      if (rateLimitStore.size <= 2500) break;
    }
  }

  const current = rateLimitStore.get(ip);
  if (!current || now - current.windowStartedAt >= RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.set(ip, { count: 1, windowStartedAt: now });
    return false;
  }
  if (current.count >= RATE_LIMIT_MAX_REQUESTS) return true;
  current.count += 1;
  return false;
}

function jsonError(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

async function verifyTurnstile(token: string, secret: string, remoteIp: string): Promise<boolean> {
  const body = new URLSearchParams({ secret, response: token });
  if (remoteIp) body.set("remoteip", remoteIp);

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) return false;
    const result = (await response.json()) as {
      success?: boolean;
      hostname?: string;
      action?: string;
    };
    if (result.success !== true || result.action !== "contact") return false;

    const allowedHostnames = (process.env.TURNSTILE_ALLOWED_HOSTNAMES ?? "")
      .split(",")
      .map((hostname) => hostname.trim().toLowerCase())
      .filter(Boolean);

    if (
      allowedHostnames.length > 0 &&
      (!result.hostname || !allowedHostnames.includes(result.hostname.toLowerCase()))
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function sendResendEmail(input: {
  apiKey: string;
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}): Promise<{ ok: boolean; status: number }> {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + input.apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: input.from,
        to: [input.to],
        ...(input.replyTo ? { reply_to: input.replyTo } : {}),
        subject: input.subject,
        text: input.text,
        html: input.html,
      }),
      signal: AbortSignal.timeout(12000),
      cache: "no-store",
    });

    if (!response.ok) {
      const providerError = (await response.json().catch(() => null)) as
        | { message?: string; name?: string }
        | null;
      console.error("[contact] Resend rejected an email:", {
        status: response.status,
        name: providerError?.name,
        message: providerError?.message,
      });
    }
    return { ok: response.ok, status: response.status };
  } catch (error) {
    console.error(
      "[contact] Resend request failed:",
      error instanceof Error ? error.name : "UnknownError",
    );
    return { ok: false, status: 0 };
  }
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonError("Please submit the form using the website form.", 415);
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return jsonError("Your message is too large. Please shorten it and try again.", 413);
  }

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return jsonError("Your message is too large. Please shorten it and try again.", 413);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody) as unknown;
  } catch {
    return jsonError("The submitted form data was not valid.", 400);
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return jsonError("The submitted form data was not valid.", 400);
  }

  const payload = parsed as ContactPayload;
  if (cleanText(payload.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = cleanText(payload.name, 80).replace(/[\r\n\u0000-\u001f\u007f]+/g, " ");
  const email = cleanText(payload.email, 254);
  const topic = cleanText(payload.topic, 40);
  const subject = cleanText(payload.subject, 120).replace(/[\r\n\u0000-\u001f\u007f]+/g, " ");
  const message = cleanText(payload.message, 5000);
  const turnstileToken = cleanText(payload.turnstileToken, 2048);

  if (name.length < 2) return jsonError("Please enter your name.", 400);
  if (!isValidEmail(email)) return jsonError("Please enter a valid email address.", 400);
  if (!ALLOWED_TOPICS.has(topic)) return jsonError("Please choose a valid message category.", 400);
  if (subject.length < 4) return jsonError("Please enter a subject of at least 4 characters.", 400);
  if (message.length < 20) return jsonError("Please enter a message of at least 20 characters.", 400);

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many messages have been submitted. Please try again later." },
      { status: 429, headers: { "Retry-After": "900" } },
    );
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY?.trim() ?? "";
  const turnstileRequired = process.env.TURNSTILE_REQUIRED?.trim().toLowerCase() === "true";

  if (turnstileRequired && !turnstileSecret) {
    console.error("[contact] Turnstile is required but TURNSTILE_SECRET_KEY is missing.");
    return jsonError("The contact service is being configured. Please try again later.", 503);
  }
  if (turnstileSecret && !turnstileToken) {
    return jsonError("Please complete the spam-protection check and try again.", 400);
  }
  if (turnstileToken && !turnstileSecret) {
    console.error("[contact] A Turnstile token was submitted but the server secret is missing.");
    return jsonError("The contact service is temporarily unavailable. Please try again later.", 503);
  }
  if (turnstileSecret && !(await verifyTurnstile(turnstileToken, turnstileSecret, ip))) {
    return jsonError("The spam-protection check expired or could not be verified. Please try again.", 400);
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = process.env.CONTACT_TO_EMAIL?.trim();
  const sender = process.env.CONTACT_FROM_EMAIL?.trim() || "onboarding@resend.dev";

  if (!apiKey || !recipient) {
    return jsonError("The contact service is not configured yet. Please try again later.", 503);
  }
  if (!isValidEmail(recipient) || !isValidEmail(sender)) {
    console.error("[contact] Contact email environment variables are invalid.");
    return jsonError("The contact service is temporarily unavailable. Please try again later.", 503);
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeTopic = escapeHtml(topic);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message);

  const notificationText = [
    "New message from the HUA OS website",
    "",
    "Name: " + name,
    "Email: " + email,
    "Category: " + topic,
    "Subject: " + subject,
    "",
    "Message:",
    message,
  ].join("\n");

  const notificationHtml = [
    '<div style="font-family:Arial,sans-serif;line-height:1.6;color:#17202b;max-width:680px;margin:0 auto">',
    '<h2 style="margin-bottom:20px">New message from the HUA OS website</h2>',
    '<table style="border-collapse:collapse;width:100%;margin-bottom:20px">',
    '<tr><td style="padding:8px 12px;background:#f3f6fa;font-weight:700;width:120px">Name</td><td style="padding:8px 12px">' + safeName + "</td></tr>",
    '<tr><td style="padding:8px 12px;background:#f3f6fa;font-weight:700">Email</td><td style="padding:8px 12px"><a href="mailto:' + safeEmail + '">' + safeEmail + "</a></td></tr>",
    '<tr><td style="padding:8px 12px;background:#f3f6fa;font-weight:700">Category</td><td style="padding:8px 12px">' + safeTopic + "</td></tr>",
    '<tr><td style="padding:8px 12px;background:#f3f6fa;font-weight:700">Subject</td><td style="padding:8px 12px">' + safeSubject + "</td></tr>",
    "</table>",
    '<h3 style="margin-bottom:8px">Message</h3>',
    '<pre style="white-space:pre-wrap;overflow-wrap:anywhere;font:14px/1.65 Arial,sans-serif;background:#f7f9fc;padding:16px;border-radius:8px">' + safeMessage + "</pre>",
    '<p style="color:#64748b;font-size:12px">Reply to this email to respond directly to the sender.</p>',
    "</div>",
  ].join("");

  const notification = await sendResendEmail({
    apiKey,
    from: sender,
    to: recipient,
    replyTo: email,
    subject: "HUA OS website query: " + subject,
    text: notificationText,
    html: notificationHtml,
  });
  if (!notification.ok) {
    return jsonError("Your message could not be delivered. Please try again later.", 502);
  }

  // The shared Resend testing sender is restricted to the account owner email.
  // Visitor acknowledgements remain disabled until a verified sender domain is configured.
  const autoReplyEnabled = process.env.CONTACT_AUTO_REPLY?.trim().toLowerCase() === "true";
  const isSharedTestingSender = sender.toLowerCase().endsWith("@resend.dev");

  if (autoReplyEnabled && !isSharedTestingSender) {
    const autoReplyText = [
      "Hello " + name + ",",
      "",
      "Thank you for contacting the HUA OS project.",
      "We have received your message and a maintainer will review it.",
      "",
      "This is an automatic acknowledgement, not a technical response to your query.",
      "",
      "HUA OS Project",
    ].join("\n");

    const autoReplyHtml = [
      '<div style="font-family:Arial,sans-serif;line-height:1.7;color:#17202b;max-width:600px;margin:0 auto">',
      "<h2>Thank you for contacting HUA OS.</h2>",
      "<p>Hello " + safeName + ",</p>",
      "<p>We have received your message. A maintainer will review it and respond when possible.</p>",
      '<p style="color:#64748b;font-size:13px">This is an automatic acknowledgement, not a technical response to your query.</p>',
      "<p>— HUA OS Project</p>",
      "</div>",
    ].join("");

    const acknowledgement = await sendResendEmail({
      apiKey,
      from: sender,
      to: email,
      replyTo: recipient,
      subject: "We received your message — HUA OS",
      text: autoReplyText,
      html: autoReplyHtml,
    });

    if (!acknowledgement.ok) {
      console.warn("[contact] Visitor acknowledgement could not be sent:", acknowledgement.status);
    }
  }

  return NextResponse.json({ ok: true });
}
