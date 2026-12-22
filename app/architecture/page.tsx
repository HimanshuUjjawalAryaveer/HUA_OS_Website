import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ArchitectureMap } from "@/components/architecture-map";
import { subsystemRelations } from "@/data/architecture";

export const metadata: Metadata = { alternates: { canonical: "/architecture" }, title: "Architecture", description: "Explore the layered HUA OS kernel architecture and subsystem relationships." };

const invariants = [
  ["Memory ownership", "A physical page, mapping, or kernel object must have a clear owner and lifetime. Reclamation cannot race with live references."],
  ["Address-space separation", "Kernel and user mappings require deliberate permissions and clear privilege boundaries."],
  ["CPU-local state", "Per-CPU data must only be accessed under the CPU ownership assumptions guaranteed by the execution path."],
  ["Lock ordering", "A consistent acquisition order and interrupt-context policy are necessary to avoid deadlocks and unsafe nesting."],
  ["Interrupt-context constraints", "Interrupt handlers have a restricted execution context; blocking and sleeping operations need explicit rules."],
  ["Scheduler invariants", "Task state, run-queue membership, CPU ownership, and wake-up transitions must agree across local and remote paths."],
  ["TLB consistency", "Mapping changes must be synchronized with remote translation caches before stale translations or backing pages are reused."],
  ["User/kernel boundary", "User requests must cross a defined interface with validation and controlled access to privileged operations."],
];

export default function ArchitecturePage() {
  return <div className="page-shell shell"><PageHero eyebrow="SYSTEM DESIGN / 03" title="Architecture is the contract between subsystems." description="HUA OS is a modular-monolithic kernel. Its layers are separated by responsibility, but connected by resource ownership, execution context, synchronization, and carefully defined invariants." /><section className="section-inline"><SectionHeading eyebrow="INTERACTIVE SYSTEM MAP" title="Explore the layers." description="Select a layer to inspect its role and open the related technical documentation. The stack is an explanatory model, not a claim that every subsystem depends on every other subsystem." /><ArchitectureMap /></section><section className="section-inline"><SectionHeading eyebrow="SUBSYSTEM INTERACTIONS" title="Dependencies are directional and specific." description="The relationships below highlight important interactions without flattening the architecture into one universal dependency graph." /><div className="relation-grid">{subsystemRelations.map((relation, index) => <article key={`${relation.from}-${relation.to}`} className="relation-card"><span>0{index + 1}</span><div className="relation-flow"><strong>{relation.from}</strong><i>→</i><strong>{relation.to}</strong></div><p>{relation.label}</p></article>)}</div></section><section className="section-inline"><SectionHeading eyebrow="CORRECTNESS INVARIANTS" title="The rules that must remain true." description="These concerns cross subsystem boundaries and shape the design of memory, scheduling, synchronization, and device access." /><div className="invariant-grid">{invariants.map(([title, desc], index) => <article key={title}><span>INV / {String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{desc}</p></article>)}</div></section><div className="source-disclaimer">Architecture details are summarized from the supplied maintainer brief; verify exact implementation and dependency edges against the current source tree.</div></div>;
}
