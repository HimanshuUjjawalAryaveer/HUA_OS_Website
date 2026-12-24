import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, ShieldAlert } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { getContactEmail, getGithubRepo } from "@/lib/server-config";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description:
    "Send questions, technical feedback, collaboration requests, and responsible reports to the HUA OS maintainers.",
};

export default function ContactPage() {
  const contactEmail = getContactEmail();
  const githubRepo = getGithubRepo();
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY?.trim() ?? "";
  const turnstileRequired = process.env.TURNSTILE_REQUIRED?.trim().toLowerCase() === "true";
  const turnstilePartiallyConfigured = Boolean(turnstileSiteKey) !== Boolean(turnstileSecret);
  const turnstileReady = !turnstileRequired && !turnstilePartiallyConfigured
    ? true
    : Boolean(turnstileSiteKey && turnstileSecret);
  const contactFormEnabled = Boolean(
    process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_TO_EMAIL?.trim() && turnstileReady,
  );

  return (
    <div className="page-shell shell">
      <PageHero
        eyebrow="CONTACT / 11"
        title="Start a conversation."
        description="Questions about HUA OS, technical discussion, contribution ideas, and collaboration requests are welcome. Send a message directly to the project maintainers."
      />

      <section className="contact-form-layout" aria-labelledby="contact-form-heading">
        <div className="contact-form-intro">
          <span className="eyebrow">MESSAGE THE MAINTAINERS</span>
          <h2 id="contact-form-heading">What's on your mind?</h2>
          <p>
            Share your question or feedback using the form. Your message will be delivered to the
            HUA OS project inbox. The reply will go to the email address you provide.
          </p>
          <div className="contact-assurance">
            <ShieldAlert size={17} aria-hidden="true" />
            <span>
              Please do not include passwords, private keys, or sensitive vulnerability details in
              this general contact form.
            </span>
          </div>
          {contactEmail ? (
            <a className="contact-direct-link" href={`mailto:${contactEmail}`}>
              Prefer email? {contactEmail} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : null}
        </div>
        <ContactForm enabled={contactFormEnabled} turnstileSiteKey={turnstileSiteKey} />
      </section>

      <section className="contact-options" aria-label="Other contact information">
        <article>
          <Mail size={21} aria-hidden="true" />
          <span className="eyebrow">GENERAL ENQUIRIES</span>
          <h2>Project contact.</h2>
          <p>
            {contactEmail
              ? "Use the configured project email address for general questions and collaboration."
              : "Use the message form above for questions, feedback, and collaboration requests."}
          </p>
          {contactEmail ? (
            <a className="button button-secondary button-small" href={`mailto:${contactEmail}`}>
              Email the maintainers <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : (
            <span className="contact-muted">Messages are routed through the contact form.</span>
          )}
        </article>
        <article>
          <ShieldAlert size={21} aria-hidden="true" />
          <span className="eyebrow">SECURITY REPORTING</span>
          <h2>Responsible disclosure.</h2>
          <p>
            Do not publish sensitive exploit details in a public issue. A dedicated private
            vulnerability-reporting channel has not yet been configured.
          </p>
          <span className="contact-muted">Private security channel not configured.</span>
        </article>
        <article>
          <ArrowUpRight size={21} aria-hidden="true" />
          <span className="eyebrow">DEVELOPMENT</span>
          <h2>Follow the engineering work.</h2>
          <p>
            Explore the project documentation and development notes before submitting a technical
            question.
          </p>
          <Link href="/docs/contributing" className="text-link">
            Contributor information <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
          {githubRepo ? (
            <div className="contact-repo-links">
              <a href={`https://github.com/${githubRepo}`} target="_blank" rel="noreferrer">
                Source repository <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={`https://github.com/${githubRepo}/issues`} target="_blank" rel="noreferrer">
                Issue tracker <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={`https://github.com/${githubRepo}/releases`} target="_blank" rel="noreferrer">
                Releases <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          ) : (
            <span className="contact-muted">
              Configure HUA_OS_GITHUB_REPO to activate source, issue, and release links.
            </span>
          )}
        </article>
      </section>
    </div>
  );
}
