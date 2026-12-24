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
};

type RateLimitEntry = { count: number; windowStartedAt: number };

// Best-effort per-instance throttling. The honeypot and server validation also apply.
// For high-traffic sites, move rate limiting to a shared store or edge firewall.
const rateLimitStore = new Map<string, RateLimitEntry>();

function text(value: unknown, maxLength: number): string {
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

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonError("Please submit the form using the website form.", 415);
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

  // Quietly accept honeypot submissions without sending email.
  if (text(payload.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = text(payload.name, 80).replace(/[\r\n\u0000-\u001f\u007f]+/g, " ");
  const email = text(payload.email, 254);
  const topic = text(payload.topic, 40);
  const subject = text(payload.subject, 120).replace(/[\r\n\u0000-\u001f\u007f]+/g, " ");
  const message = text(payload.message, 5000);

  if (name.length < 2) return jsonError("Please enter your name.", 400);
  if (!isValidEmail(email)) return jsonError("Please enter a valid email address.", 400);
  if (!ALLOWED_TOPICS.has(topic)) return jsonError("Please choose a valid message category.", 400);
  if (subject.length < 4) return jsonError("Please enter a subject of at least 4 characters.", 400);
  if (message.length < 20) return jsonError("Please enter a message of at least 20 characters.", 400);

  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
  const ip = forwardedFor || request.headers.get("x-real-ip")?.trim() || "";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many messages have been submitted. Please try again later." },
      { status: 429, headers: { "Retry-After": "900" } },
    );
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

  const emailText = [
    "New message from the HUA OS website",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Category: ${topic}`,
    `Subject: ${subject}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const emailHtml = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#17202b;max-width:680px;margin:0 auto">
      <h2 style="margin-bottom:20px">New message from the HUA OS website</h2>
      <table style="border-collapse:collapse;width:100%;margin-bottom:20px">
        <tr><td style="padding:8px 12px;background:#f3f6fa;font-weight:700;width:120px">Name</td><td style="padding:8px 12px">${safeName}</td></tr>
        <tr><td style="padding:8px 12px;background:#f3f6fa;font-weight:700">Email</td><td style="padding:8px 12px"><a href="mailto:${safeEmail}">${safeEmail}</a></td></tr>
        <tr><td style="padding:8px 12px;background:#f3f6fa;font-weight:700">Category</td><td style="padding:8px 12px">${safeTopic}</td></tr>
        <tr><td style="padding:8px 12px;background:#f3f6fa;font-weight:700">Subject</td><td style="padding:8px 12px">${safeSubject}</td></tr>
      </table>
      <h3 style="margin-bottom:8px">Message</h3>
      <pre style="white-space:pre-wrap;overflow-wrap:anywhere;font:14px/1.65 Arial,sans-serif;background:#f7f9fc;padding:16px;border-radius:8px">${safeMessage}</pre>
      <p style="color:#64748b;font-size:12px">Reply to this email to respond directly to the sender.</p>
    </div>
  `;

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: email,
        subject: `HUA OS website query: ${subject}`,
        text: emailText,
        html: emailHtml,
      }),
      signal: AbortSignal.timeout(12_000),
      cache: "no-store",
    });

    if (!resendResponse.ok) {
      const providerError = (await resendResponse.json().catch(() => null)) as
        | { message?: string; name?: string }
        | null;
      console.error("[contact] Resend rejected a message:", {
        status: resendResponse.status,
        name: providerError?.name,
        message: providerError?.message,
      });
      return jsonError("Your message could not be delivered. Please try again later.", 502);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(
      "[contact] Email delivery request failed:",
      error instanceof Error ? error.name : "UnknownError",
    );
    return jsonError("Email delivery is temporarily unavailable. Please try again later.", 502);
  }
}
