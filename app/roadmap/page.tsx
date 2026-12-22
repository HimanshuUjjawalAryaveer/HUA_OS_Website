import type { Metadata } from "next";
import { ArrowDown, Flag, Milestone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { StatusBadge } from "@/components/status-badge";
import { roadmap } from "@/data/roadmap";

export const metadata: Metadata = { alternates: { canonical: "/roadmap" }, title: "Roadmap", description: "HUA OS future development phases from kernel foundations to a complete computing environment." };

export default function RoadmapPage() {
  return <div className="page-shell shell"><PageHero eyebrow="DEVELOPMENT DIRECTION / 08" title="A long-term system, built in deliberate phases." description="The roadmap moves from kernel correctness and multiprocessor execution toward a dependable device layer, system services, graphics, and an independent application environment." aside={<div className="roadmap-aside"><Milestone size={20} /><strong>7 PHASES</strong><span>LONG-TERM DIRECTION</span><small>Sequence may evolve with engineering findings.</small></div>} /><div className="roadmap-callout"><Flag size={18} /><p><strong>Stage 2C.24</strong> is shown as a maintainer-reported passing milestone for unified all-AP timer-preemptive scheduling. It is not an independent certification or a claim that all SMP work is complete.</p></div><div className="roadmap-timeline">{roadmap.map((phase) => <section className="roadmap-phase" key={phase.number}><div className="roadmap-phase-marker"><span>{phase.number}</span><i /></div><div className="roadmap-phase-content"><div className="roadmap-phase-head"><div><span className="eyebrow">PHASE {phase.number}</span><h2>{phase.title}</h2><p>{phase.subtitle}</p></div><ArrowDown size={17} /></div><div className="roadmap-items">{phase.items.map((item) => <article key={item.title}><div><strong>{item.title}</strong>{item.description && <p>{item.description}</p>}</div><StatusBadge status={item.status} small /></article>)}</div></div></section>)}</div><p className="source-disclaimer">Roadmap items are future objectives unless explicitly labeled otherwise. No dates or completion percentages are fabricated.</p></div>;
}
