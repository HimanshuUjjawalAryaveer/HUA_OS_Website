import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { docs } from "@/data/docs";
import { PageHero } from "@/components/page-hero";
import { CodeBlock } from "@/components/code-block";

export function generateStaticParams() { return docs.map((doc) => ({ slug: doc.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const doc = docs.find((entry) => entry.slug === slug); return { title: doc?.title ?? "Documentation", description: doc?.summary ?? "HUA OS documentation.", alternates: { canonical: `/docs/${slug}` } }; }

export default async function DocumentationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = docs.find((entry) => entry.slug === slug);
  if (!doc) notFound();
  const currentIndex = docs.findIndex((entry) => entry.slug === slug);
  const previous = docs[currentIndex - 1];
  const next = docs[currentIndex + 1];
  return <div className="page-shell shell docs-article-page"><div className="breadcrumb"><Link href="/docs">Documentation</Link><span>/</span><span>{doc.category}</span></div><PageHero eyebrow={`DOCUMENTATION / ${doc.category.toUpperCase()}`} title={doc.title} description={doc.summary} aside={<div className="docs-hero-stat"><BookOpen size={20} /><strong>{String(currentIndex + 1).padStart(2, "0")}</strong><span>TOPIC</span><small>{doc.status}</small></div>} /><div className="docs-article-layout"><aside className="docs-sidebar"><span className="eyebrow">ON THIS PAGE</span>{doc.sections.map((section, index) => <a key={section.heading} href={`#section-${index + 1}`}>{section.heading}</a>)}<Link href="/docs" className="docs-sidebar-back"><ArrowLeft size={13} /> All documentation</Link></aside><article className="docs-article">{doc.sections.map((section, index) => <section id={`section-${index + 1}`} className="docs-article-section" key={section.heading}><span className="article-section-number">SECTION {String(index + 1).padStart(2, "0")}</span><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}{section.code && <CodeBlock code={section.code} />}</section>)}<div className="docs-article-disclaimer">This page is based on the supplied HUA OS project brief. It is an architectural summary, not a substitute for source-level implementation documentation or verified test evidence.</div><div className="docs-pagination">{previous ? <Link href={`/docs/${previous.slug}`}><span><ArrowLeft size={14} /> PREVIOUS</span><strong>{previous.title}</strong></Link> : <span />}{next && <Link href={`/docs/${next.slug}`} className="docs-next"><span>NEXT <ArrowRight size={14} /></span><strong>{next.title}</strong></Link>}</div></article></div></div>;
}
