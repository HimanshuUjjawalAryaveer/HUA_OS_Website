import Link from "next/link";
import { ArrowRight, ArrowUpRight, Cpu, Layers3, LockKeyhole, MemoryStick, Network, TerminalSquare, Workflow } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { FeatureCard } from "@/components/feature-card";
import { ArchitectureMap } from "@/components/architecture-map";
import { GitHubSummary } from "@/components/github-summary";
import { allFeatures } from "@/data/features";
import { project } from "@/data/project";

const pillars = [
  { icon: MemoryStick, title: "Memory, deliberately managed", description: "Physical page ownership, virtual address spaces, mapping rules, and kernel allocation." },
  { icon: Network, title: "Concurrency built in", description: "Per-CPU state, synchronization, task migration, and the constraints of SMP execution." },
  { icon: Workflow, title: "Scheduling as a system", description: "Preemption, fair and real-time policies, sleep/wake paths, and lifecycle management." },
  { icon: LockKeyhole, title: "Boundaries that matter", description: "Privilege separation, resource lifetime, defensive interfaces, and memory protection." },
];

export default function HomePage() {
  return <>
    <section className="home-hero shell">
      <div className="hero-copy">
        <div className="hero-kicker"><span className="live-dot" /> INDEPENDENT SYSTEMS ENGINEERING <span className="kicker-separator">/</span> X86-64</div>
        <h1>HUA OS<span className="hero-title-line">Engineering a Modern<br /><em>Operating System.</em></span></h1>
        <p className="hero-description">{project.description}</p>
        <div className="hero-actions"><Link href="/architecture" className="button button-primary button-large">Explore HUA OS <ArrowRight size={16} /></Link><Link href="/features" className="button button-secondary button-large">Explore features <ArrowUpRight size={15} /></Link></div>
        <div className="hero-footnote"><span>MODULAR-MONOLITHIC KERNEL</span><span>BUILT WITH C + NASM</span><span>UEFI · LIMINE · QEMU</span></div>
      </div>
      <div className="hero-visual" aria-label="Illustrative layered HUA OS kernel architecture"><div className="hero-visual-grid" /><div className="visual-topline"><span>HUA / KERNEL VIEW</span><span>ARCH / 64</span></div><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="core-chip"><div className="core-chip-mark"><span /><span /><span /></div><strong>HUA<span>OS</span></strong><small>KERNEL CORE</small></div><div className="visual-node node-memory"><MemoryStick size={14} /><span>MEMORY</span><small>PMM · VMM</small></div><div className="visual-node node-scheduler"><Workflow size={14} /><span>SCHEDULER</span><small>EEVDF · RT</small></div><div className="visual-node node-smp"><Cpu size={14} /><span>SMP</span><small>PER-CPU STATE</small></div><div className="visual-node node-device"><Layers3 size={14} /><span>DEVICE LAYER</span><small>MMIO · ACPI</small></div><div className="visual-connector connector-a" /><div className="visual-connector connector-b" /><div className="visual-connector connector-c" /><div className="visual-bottomline"><span>MODULAR-MONOLITHIC</span><span>ENGINEERING IN PROGRESS <i /></span></div></div>
    </section>

    <section className="trust-strip"><div className="shell trust-strip-inner"><div><span className="trust-label">TARGET ARCHITECTURE</span><strong>x86-64</strong></div><div><span className="trust-label">KERNEL MODEL</span><strong>Modular-monolithic</strong></div><div><span className="trust-label">CORE LANGUAGES</span><strong>C <i>+</i> NASM</strong></div><div><span className="trust-label">BOOT ENVIRONMENT</span><strong>UEFI / Limine</strong></div></div></section>

    <section className="section shell intro-section"><div className="intro-heading"><span className="eyebrow">01 / PROJECT</span><h2>Not a distribution.<br /><span>A system built from first principles.</span></h2></div><div className="intro-copy"><p>HUA OS is an independent operating-system engineering project. Its focus is the architecture beneath the interface: memory, execution, interrupts, multiprocessor coordination, and the hardware boundaries that make a complete system possible.</p><Link href="/about" className="text-link">The project philosophy <ArrowRight size={15} /></Link></div></section>

    <section className="section section-alt"><div className="shell"><SectionHeading eyebrow="02 / ENGINEERING PRINCIPLES" title="Build the foundations. Respect the invariants." description="An operating system is an interconnected system. Correctness in one subsystem must not compromise another." /><div className="pillar-grid">{pillars.map((item, index) => { const Icon = item.icon; return <article className="pillar-card" key={item.title}><span className="pillar-number">0{index + 1}</span><Icon size={20} strokeWidth={1.7} /><h3>{item.title}</h3><p>{item.description}</p></article>; })}</div></div></section>

    <section className="section shell"><div className="section-row-heading"><SectionHeading eyebrow="03 / CAPABILITIES" title="Kernel engineering, subsystem by subsystem." description="A snapshot of the system foundations and the work still ahead." /><Link href="/features" className="text-link section-heading-link">All features <ArrowRight size={15} /></Link></div><div className="feature-grid home-feature-grid">{allFeatures.slice(0, 6).map((feature) => <FeatureCard key={feature.title} feature={feature} />)}</div></section>

    <section className="section section-dark"><div className="shell"><div className="section-row-heading"><SectionHeading eyebrow="04 / ARCHITECTURE" title="A layered kernel. A connected system." description="Explore the roles, boundaries, and relationships across the HUA OS architecture." /><Link href="/architecture" className="text-link section-heading-link">Explore architecture <ArrowRight size={15} /></Link></div><ArchitectureMap /></div></section>

    <section className="section shell"><div className="section-row-heading"><SectionHeading eyebrow="05 / DEVELOPMENT" title="Progress, without inflated claims." description="Implementation status is distinct from test milestones, ongoing work, and future plans." /><Link href="/development" className="text-link section-heading-link">Development dashboard <ArrowRight size={15} /></Link></div><div className="progress-overview"><div className="progress-highlight"><div className="progress-highlight-icon"><Cpu size={19} /></div><span className="eyebrow">REPORTED MILESTONE</span><h3>Stage 2C.24</h3><p>Unified all-AP timer-preemptive scheduling, reported as a passing development milestone.</p><Link href="/docs/smp" className="text-link">Explore SMP architecture <ArrowRight size={15} /></Link><small>Maintainer-reported; not independently certified.</small></div><div className="progress-side"><div><span>01</span><strong>Kernel foundations</strong><small>Boot · PMM · VMM · scheduling</small></div><div><span>02</span><strong>Multiprocessor execution</strong><small>Per-CPU state · IPI · synchronization</small></div><div><span>03</span><strong>Next engineering horizon</strong><small>Device access · resource management · drivers</small></div></div></div></section>

    <section className="section section-alt"><div className="shell roadmap-preview"><div><span className="eyebrow">06 / THE ROAD AHEAD</span><h2>From kernel foundations<br />to a complete environment.</h2><p>Device management, system services, storage, networking, and a native graphical experience form the longer-term direction.</p><Link href="/roadmap" className="button button-secondary">View the roadmap <ArrowRight size={15} /></Link></div><div className="roadmap-steps"><div className="roadmap-step is-current"><span>01</span><div><strong>Kernel foundation</strong><small>Memory · execution · SMP</small></div><b>FOUNDATION</b></div><div className="roadmap-step"><span>02</span><div><strong>Hardware & system services</strong><small>Devices · storage · input</small></div><b>FUTURE WORK</b></div><div className="roadmap-step"><span>03</span><div><strong>Graphical environment</strong><small>Graphics · windows · desktop</small></div><b>FUTURE WORK</b></div><div className="roadmap-step"><span>04</span><div><strong>Application ecosystem</strong><small>Utilities · tools · applications</small></div><b>FUTURE WORK</b></div></div></div></section>

    <section className="section shell docs-cta"><div className="docs-cta-icon"><TerminalSquare size={23} /></div><div><span className="eyebrow">07 / DOCUMENTATION</span><h2>Understand the system, not just the surface.</h2><p>Technical documentation for architecture, memory, scheduling, SMP, and the development workflow.</p></div><Link href="/docs" className="button button-primary">Open documentation <ArrowRight size={15} /></Link></section>

    <section className="section section-github"><div className="shell"><div className="github-topline"><span className="eyebrow">08 / OPEN DEVELOPMENT</span><span className="github-topline-note">SOURCE CODE & PROJECT UPDATES</span></div><div className="github-heading"><h2>Built in the open.<br /><em>Engineered with intent.</em></h2><p>Explore the source, follow development, and review the work as the system evolves.</p></div><GitHubSummary /></div></section>
  </>;
}
