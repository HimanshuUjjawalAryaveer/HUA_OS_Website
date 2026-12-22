import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, ShieldAlert } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { getContactEmail } from "@/lib/server-config";

export const metadata: Metadata = { alternates: { canonical: "/contact" }, title: "Contact", description: "Contact and responsible reporting information for the HUA OS project." };

export default function ContactPage() {
  const contactEmail = getContactEmail();
  return <div className="page-shell shell"><PageHero eyebrow="CONTACT / 11" title="Connect with the project." description="Questions, technical discussion, contributions, and responsible issue reporting should use a channel maintained by the HUA OS project." /><section className="contact-options">{contactEmail ? <article><Mail size={21} /><span className="eyebrow">GENERAL ENQUIRIES</span><h2>Project contact</h2><p>Use the configured project contact address for general questions and collaboration.</p><a className="button button-primary" href={`mailto:${contactEmail}`}>Email the maintainers <ArrowUpRight size={15} /></a></article> : <article><Mail size={21} /><span className="eyebrow">GENERAL ENQUIRIES</span><h2>Contact is not configured yet.</h2><p>The maintainers have not supplied a public contact address for this website. No inactive form is shown as though messages could be delivered.</p><code>NEXT_PUBLIC_CONTACT_EMAIL</code></article>}<article><ShieldAlert size={21} /><span className="eyebrow">SECURITY REPORTING</span><h2>Responsible disclosure.</h2><p>Do not publish sensitive exploit details in a public issue. Configure a private security reporting address or platform advisory process before inviting vulnerability reports.</p><span className="contact-muted">Private security channel not configured.</span></article><article><ArrowUpRight size={21} /><span className="eyebrow">DEVELOPMENT</span><h2>Follow the engineering work.</h2><p>Repository issues, pull requests, contribution rules, and discussions can be linked once the official source repository is configured.</p><Link href="/docs/contributing" className="text-link">Contributor information →</Link></article></section></div>;
}
