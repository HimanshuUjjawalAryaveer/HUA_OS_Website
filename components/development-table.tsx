import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";

const rows = [
  ["Boot & platform", "UEFI, Limine, kernel entry", "Implemented", "/docs/boot-process"],
  ["PMM", "Physical page allocation", "Implemented", "/docs/physical-memory"],
  ["VMM", "Virtual memory and page tables", "Implemented", "/docs/virtual-memory"],
  ["Heap", "Kernel allocation and reclamation", "In progress", "/docs/kernel-heap"],
  ["Scheduler", "Fair and real-time scheduling", "Implemented", "/docs/scheduler"],
  ["SMP", "Multiprocessor execution", "In progress", "/docs/smp"],
  ["Synchronization", "Locks and cross-CPU coordination", "In progress", "/docs/synchronization"],
  ["Processes & syscalls", "Process lifecycle and kernel/user interface", "In progress", "/docs/processes-syscalls"],
  ["ELF64", "Executable loading", "In progress", "/docs/processes-syscalls"],
  ["Interrupts & timers", "Interrupt infrastructure and timer events", "Implemented", "/docs/interrupts-timers"],
  ["Device foundation", "Port I/O, MMIO, and resource management", "In progress", "/devices"],
  ["ACPI", "Hardware discovery and runtime event handling", "In progress", "/devices"],
  ["DMA", "Device-visible memory mapping", "Planned", "/devices"],
  ["Terminal", "Text-based diagnostics and interaction", "Implemented", "/docs"],
  ["Graphical environment", "Native graphics and desktop", "Planned", "/roadmap"],
] as const;

export function DevelopmentTable() {
  return <div className="development-table-wrap"><table className="development-table"><thead><tr><th>Subsystem</th><th>Development area</th><th>Status</th><th><span className="sr-only">Details</span></th></tr></thead><tbody>{rows.map(([name, area, status, href]) => <tr key={name}><td className="development-name">{name}</td><td>{area}</td><td><StatusBadge status={status} small /></td><td><Link href={href} className="table-arrow" aria-label={`Open ${name} details`}><ArrowUpRight size={15} /></Link></td></tr>)}</tbody></table><p className="table-footnote">Status snapshot based on the supplied maintainer brief; not independently audited against the current source tree or CI.</p></div>;
}
