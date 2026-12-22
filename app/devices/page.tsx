import type { Metadata } from "next";
import Link from "next/link";
import { Activity, CircuitBoard, HardDrive, MemoryStick, Monitor, Network, RadioTower, Usb } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { StatusBadge } from "@/components/status-badge";

export const metadata: Metadata = { alternates: { canonical: "/devices" }, title: "Hardware & devices", description: "HUA OS device architecture, hardware access, ACPI, DMA, and planned driver development." };
const deviceAreas = [
  { title: "Port I/O & MMIO", icon: CircuitBoard, status: "In progress" as const, text: "Low-level register access through x86 port I/O and memory-mapped device regions. Correct cache attributes, ordering, and resource ownership are essential." },
  { title: "DMA foundation", icon: MemoryStick, status: "Planned" as const, text: "DMA allocation and mapping, device-visible addresses, masks, alignment, buffer lifetime, and synchronization." },
  { title: "ACPI & platform events", icon: Activity, status: "In progress" as const, text: "uACPI integration direction, SCI/GPE runtime handling, AML processing, and event acknowledgement. Complete ACPI and power management are not claimed." },
  { title: "PCI / PCIe", icon: RadioTower, status: "Planned" as const, text: "Bus discovery and resource enumeration to support future device-driver binding." },
  { title: "Storage & block devices", icon: HardDrive, status: "Planned" as const, text: "Storage-controller discovery, block-device abstraction, and future AHCI/NVMe support." },
  { title: "USB & input", icon: Usb, status: "Planned" as const, text: "USB host controllers, keyboard and mouse drivers, event delivery, and input subsystem integration." },
  { title: "Display & graphics", icon: Monitor, status: "Planned" as const, text: "Framebuffer and display device support as foundations for graphics primitives and the future desktop." },
  { title: "Network & audio", icon: Network, status: "Planned" as const, text: "Network interfaces, audio hardware, and their supporting system services." },
];

export default function DevicesPage() {
  return <div className="page-shell shell"><PageHero eyebrow="HARDWARE FOUNDATION / 09" title="The next layer: reliable access to real hardware." description="Before broad driver coverage comes a carefully designed device layer: resource ownership, memory-mapped access, platform discovery, ordering, and lifecycle management." /><section className="devices-intro"><div><span className="eyebrow">ENGINEERING PRIORITY</span><h2>Make hardware access predictable before making it broad.</h2></div><p>Device drivers sit at the boundary between the kernel and hardware. Their correctness depends on physical resource ownership, virtual mappings, interrupt routing, synchronization, and device-visible memory constraints.</p></section><section className="section-inline"><SectionHeading eyebrow="DEVICE DEVELOPMENT AREAS" title="A staged hardware roadmap." description="The status beside each area reflects the supplied maintainer brief. Planned drivers are not represented as available hardware support." /><div className="device-grid">{deviceAreas.map((area) => { const Icon = area.icon; return <article className="device-card" key={area.title}><div className="device-card-top"><Icon size={20} /><StatusBadge status={area.status} small /></div><h3>{area.title}</h3><p>{area.text}</p></article>; })}</div></section><section className="acpi-checkpoint"><div className="acpi-checkpoint-icon"><Activity size={22} /></div><div><span className="eyebrow">REPORTED DEVELOPMENT CHECKPOINT</span><h2>SCI runtime event delivery & GPE wake-gate audit</h2><p>The project brief reports a checkpoint involving GPE.1 event delivery, W1C status clearing, AML processing, and runtime-enable restoration.</p><small>This is a maintainer-reported checkpoint, not an independently reproduced test result or proof of complete ACPI support.</small></div></section><div className="page-end-note"><Link href="/docs/device-access" className="text-link">Read the hardware access documentation →</Link></div></div>;
}
