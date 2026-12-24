"use client";

import Script from "next/script";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, LoaderCircle, Send, ShieldCheck } from "lucide-react";

type ContactFormProps = {
  enabled: boolean;
  turnstileSiteKey?: string;
};

type FormStatus = "idle" | "sending" | "success" | "error";

type TurnstileOptions = {
  sitekey: string;
  action: string;
  theme: "auto";
  size: "flexible";
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": () => void;
};

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: TurnstileOptions) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

const topics = [
  "General question",
  "Technical question",
  "Bug report",
  "Contribution",
  "Collaboration",
  "Other",
];

export function ContactForm({ enabled, turnstileSiteKey = "" }: ContactFormProps) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const [scriptReady, setScriptReady] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileContainer = useRef<HTMLDivElement>(null);
  const turnstileWidgetId = useRef<string | null>(null);

  useEffect(() => {
    if (!turnstileSiteKey || !scriptReady || !window.turnstile || !turnstileContainer.current) {
      return;
    }

    const widgetId = window.turnstile.render(turnstileContainer.current, {
      sitekey: turnstileSiteKey,
      action: "contact",
      theme: "auto",
      size: "flexible",
      callback: (token) => setTurnstileToken(token),
      "expired-callback": () => setTurnstileToken(""),
      "error-callback": () => setTurnstileToken(""),
    });
    turnstileWidgetId.current = widgetId;

    return () => {
      if (turnstileWidgetId.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetId.current);
        turnstileWidgetId.current = null;
      }
    };
  }, [scriptReady, turnstileSiteKey]);

  function resetTurnstile() {
    setTurnstileToken("");
    if (turnstileWidgetId.current && window.turnstile) {
      window.turnstile.reset(turnstileWidgetId.current);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setFeedback("");

    if (turnstileSiteKey && !turnstileToken) {
      setStatus("error");
      setFeedback("Complete the spam-protection check before sending your message.");
      return;
    }

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      topic: formData.get("topic"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      website: formData.get("website"),
      turnstileToken,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => null)) as { error?: string } | null;

      if (!response.ok) {
        throw new Error(result?.error || "Your message could not be sent. Please try again.");
      }

      formElement.reset();
      resetTurnstile();
      setStatus("success");
      setFeedback("Your message has been sent. Thanks for contacting the HUA OS team.");
    } catch (error) {
      resetTurnstile();
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again in a moment.",
      );
    }
  }

  if (!enabled) {
    return (
      <div className="contact-form-card contact-form-not-ready" role="status">
        <ShieldCheck size={22} aria-hidden="true" />
        <h2>Message delivery is being configured.</h2>
        <p>
          The contact form will be available after the maintainers configure the private email
          service and spam-protection settings for this deployment.
        </p>
      </div>
    );
  }

  return (
    <>
      {turnstileSiteKey ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={() => setScriptReady(true)}
        />
      ) : null}
      <form className="contact-form-card" onSubmit={handleSubmit}>
        <div className="contact-form-grid">
          <div className="contact-field">
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" name="name" type="text" autoComplete="name" minLength={2} maxLength={80} placeholder="How should we address you?" required />
          </div>
          <div className="contact-field">
            <label htmlFor="contact-email">Email address</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" required />
          </div>
          <div className="contact-field contact-field-full">
            <label htmlFor="contact-topic">What is this about?</label>
            <select id="contact-topic" name="topic" defaultValue="General question" required>
              {topics.map((topic) => <option key={topic} value={topic}>{topic}</option>)}
            </select>
          </div>
          <div className="contact-field contact-field-full">
            <label htmlFor="contact-subject">Subject</label>
            <input id="contact-subject" name="subject" type="text" minLength={4} maxLength={120} placeholder="A short summary of your query" required />
          </div>
          <div className="contact-field contact-field-full">
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" rows={6} minLength={20} maxLength={5000} placeholder="Write your question or message here..." required />
            <span className="contact-field-hint">Please include enough detail for us to understand your query.</span>
          </div>
        </div>

        <div className="contact-honeypot" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        {turnstileSiteKey ? (
          <div className="contact-turnstile-wrap">
            <div ref={turnstileContainer} aria-label="Spam protection check" />
            <span className="contact-field-hint">Spam protection provided by Cloudflare Turnstile.</span>
          </div>
        ) : null}

        <div className="contact-form-bottom">
          <p className="contact-privacy-note">
            <ShieldCheck size={15} aria-hidden="true" /> Your details are used only to respond to this message.
          </p>
          <button className="button button-primary button-large contact-submit" type="submit" disabled={status === "sending"}>
            {status === "sending" ? (
              <><LoaderCircle size={15} className="contact-spinner" aria-hidden="true" /> Sending...</>
            ) : (
              <>Send message <Send size={15} aria-hidden="true" /></>
            )}
          </button>
        </div>

        {feedback ? (
          <div className={"contact-feedback contact-feedback-" + status} role={status === "error" ? "alert" : "status"}>
            {status === "success" ? <CheckCircle2 size={17} aria-hidden="true" /> : <AlertCircle size={17} aria-hidden="true" />}
            <span>{feedback}</span>
          </div>
        ) : null}
      </form>
    </>
  );
}
