"use client";

import Script from "next/script";
import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, LoaderCircle, Send, ShieldCheck } from "lucide-react";

type ContactFormProps = {
  enabled: boolean;
  turnstileSiteKey?: string;
};

type FormStatus = "idle" | "sending" | "success" | "error";

const topics = [
  "General question",
  "Technical question",
  "Bug report",
  "Contribution",
  "Collaboration",
  "Other",
];

declare global {
  interface Window {
    turnstile?: { reset: () => void };
  }
}

export function ContactForm({ enabled, turnstileSiteKey = "" }: ContactFormProps) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setFeedback("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const turnstileToken = formData.get("cf-turnstile-response");

    if (turnstileSiteKey && (typeof turnstileToken !== "string" || !turnstileToken)) {
      setStatus("error");
      setFeedback("Complete the spam-protection check before sending your message.");
      setStatus("idle");
      return;
    }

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
      const result = (await response.json().catch(() => null)) as
        | { error?: string }
        | null;

      if (!response.ok) {
        throw new Error(result?.error || "Your message could not be sent. Please try again.");
      }

      form.reset();
      window.turnstile?.reset();
      setStatus("success");
      setFeedback("Your message has been sent. Thanks for contacting the HUA OS team.");
    } catch (error) {
      window.turnstile?.reset();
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
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="afterInteractive"
        />
      ) : null}
      <form className="contact-form-card" onSubmit={handleSubmit}>
        <div className="contact-form-grid">
          <div className="contact-field">
            <label htmlFor="contact-name">Your name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              minLength={2}
              maxLength={80}
              placeholder="How should we address you?"
              required
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-email">Email address</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="contact-field contact-field-full">
            <label htmlFor="contact-topic">What is this about?</label>
            <select id="contact-topic" name="topic" defaultValue="General question" required>
              {topics.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>

          <div className="contact-field contact-field-full">
            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              minLength={4}
              maxLength={120}
              placeholder="A short summary of your query"
              required
            />
          </div>

          <div className="contact-field contact-field-full">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={6}
              minLength={20}
              maxLength={5000}
              placeholder="Write your question or message here..."
              required
            />
            <span className="contact-field-hint">
              Please include enough detail for us to understand your query.
            </span>
          </div>
        </div>

        {/* Honeypot field: real visitors should leave this empty. */}
        <div className="contact-honeypot" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        {turnstileSiteKey ? (
          <div className="contact-turnstile-wrap">
            <div
              className="cf-turnstile"
              data-sitekey={turnstileSiteKey}
              data-theme="auto"
              data-size="flexible"
            />
          </div>
        ) : null}

        <div className="contact-form-bottom">
          <p className="contact-privacy-note">
            <ShieldCheck size={15} aria-hidden="true" /> Your details are used only to respond to this
            message.
          </p>
          <button
            className="button button-primary button-large contact-submit"
            type="submit"
            disabled={status === "sending"}
          >
            {status === "sending" ? (
              <>
                <LoaderCircle size={15} className="contact-spinner" aria-hidden="true" /> Sending...
              </>
            ) : (
              <>
                Send message <Send size={15} aria-hidden="true" />
              </>
            )}
          </button>
        </div>

        {feedback ? (
          <div
            className={`contact-feedback contact-feedback-${status}`}
            role={status === "error" ? "alert" : "status"}
          >
            {status === "success" ? (
              <CheckCircle2 size={17} aria-hidden="true" />
            ) : (
              <AlertCircle size={17} aria-hidden="true" />
            )}
            <span>{feedback}</span>
          </div>
        ) : null}
      </form>
    </>
  );
}
