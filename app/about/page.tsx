import type { Metadata } from "next";
import { Code2, Cpu, Layers3, ShieldCheck, Target, Wrench } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { project } from "@/data/project";

export const metadata: Metadata = { alternates: { canonical: "/about" }, title: "About HUA OS", description: "Project identity, architecture, and engineering principles behind HUA OS." };

const identity = [
  { label: "Architecture", value: "Modular-monolithic", icon: Layers3 },
  { label: "Target", value: "x86-64", icon: Cpu },
  { label: "Languages", value: "C / NASM Assembly", icon: Code2 },
  { label: "Boot environment", value: "UEFI / Limine", icon: Wrench },
  { label: "Development", value: "QEMU / OVMF", icon: Target },
  { label: "Focus", value: "Correctness & maintainability", icon: ShieldCheck },
];

export default function AboutPage() {
  return <div className="page-shell shell"><PageHero eyebrow="ABOUT THE PROJECT / 01" title="An operating system is an engineering discipline." description="HUA OS is an independently developed, research-oriented operating system exploring the systems work beneath a complete computing environment." /><section className="about-statement"><div className="about-statement-line" /><p>Not a Linux distribution. Not a compatibility layer. A kernel architecture developed independently, with careful attention to how its parts fit together.</p></section><section className="section-inline"><SectionHeading eyebrow="PROJECT IDENTITY" title="The system, at a glance." description="A technical project identity, grounded in the current maintainer brief." /><div className="identity-grid">{identity.map(({ label, value, icon: Icon }) => <div className="identity-item" key={label}><Icon size={17} /><span>{label}</span><strong>{value}</strong></div>)}</div></section><section className="section-inline"><SectionHeading eyebrow="ENGINEERING PHILOSOPHY" title="The principles behind every subsystem." description="An operating system is an interconnected system. Its reliability depends on the contracts and invariants shared across its layers." /><div className="principle-list">{project.principles.map((principle, index) => <article key={principle.title}><span>0{index + 1}</span><div><h3>{principle.title}</h3><p>{principle.description}</p></div></article>)}</div></section><section className="about-bottom-callout"><span className="eyebrow">LONG-TERM DIRECTION</span><h2>From a robust kernel foundation<br />to a complete computing environment.</h2><p>Terminal and diagnostic tools are the early interface. System services, devices, graphics, and a native desktop remain part of the longer-term roadmap.</p><a href="/roadmap" className="text-link">See the roadmap →</a></section><p className="source-disclaimer">Project details on this page are based on the supplied maintainer brief and have not been independently audited against the latest source tree.</p></div>;
}
