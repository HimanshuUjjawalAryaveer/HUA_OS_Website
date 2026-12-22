import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Code2, Cpu, Layers3, Terminal } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { docs, docCategories } from "@/data/docs";

export const metadata: Metadata = { alternates: { canonical: "/docs" }, title: "Documentation", description: "Technical documentation for HUA OS architecture, kernel subsystems, and development." };
const icons = [BookOpen, Layers3, Cpu, Code2, Terminal, ArrowUpRight];

export default function DocsPage() {
  return <div className="page-shell shell"><PageHero eyebrow="DOCUMENTATION / 04" title="Understand how the system works." description="A growing technical reference for the HUA OS kernel, its subsystem boundaries, architecture decisions, and development workflow." aside={<div className="docs-hero-stat"><BookOpen size={20} /><strong>{docs.length}</strong><span>DOCUMENTED TOPICS</span><small>Initial documentation set</small></div>} /><div className="docs-category-grid">{docCategories.map((category, index) => { const Icon = icons[index] ?? BookOpen; const categoryDocs = docs.filter((doc) => doc.category === category); return <section className="docs-category" key={category}><div className="docs-category-head"><Icon size={18} /><h2>{category}</h2><span>{String(categoryDocs.length).padStart(2, "0")}</span></div>{categoryDocs.length ? <div className="docs-links">{categoryDocs.map((doc) => <Link href={`/docs/${doc.slug}`} key={doc.slug} className="docs-link"><span><strong>{doc.title}</strong><small>{doc.summary}</small></span><ArrowUpRight size={15} /></Link>)}</div> : <div className="docs-empty-category"><p>Documentation topics in this category are planned.</p><Link href="/roadmap">View future direction <ArrowUpRight size={13} /></Link></div>}</section>; })}</div><div className="docs-footer-note"><span className="eyebrow">DOCUMENTATION STATUS</span><p>This initial documentation set summarizes the supplied project brief. Detailed code excerpts, exact build instructions, and subsystem implementation references should be added from the verified repository rather than guessed.</p></div></div>;
}
