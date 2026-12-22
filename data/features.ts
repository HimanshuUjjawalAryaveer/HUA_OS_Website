export type Status = "Implemented" | "Reported passing" | "In progress" | "Planned" | "Not started";

export type Feature = {
  title: string;
  description: string;
  status: Status;
  details: string[];
  href?: string;
  note?: string;
};

export const statusCopy: Record<Status, string> = {
  Implemented: "Described as present in the supplied maintainer brief; not independently audited here.",
  "Reported passing": "A milestone or test result reported by the project maintainer; not independently certified.",
  "In progress": "Active engineering work or an incomplete subsystem foundation.",
  Planned: "A stated direction for future development, not a current capability.",
  "Not started": "No implementation is being claimed in this snapshot.",
};

export const featureGroups: { title: string; eyebrow: string; description: string; features: Feature[] }[] = [
  {
    title: "Boot & platform foundation",
    eyebrow: "01 / Platform",
    description: "The early execution path that brings the machine from firmware hand-off into the kernel environment.",
    features: [
      { title: "x86-64 kernel entry", description: "A 64-bit kernel foundation with a higher-half layout.", status: "Implemented", details: ["UEFI boot environment", "Limine bootloader integration", "Kernel entry and early initialization", "Kernel link base: 0xffffffff80000000", "HHDM base: 0xFFFF800000000000"], href: "/docs/boot-process" },
      { title: "Boot-time memory map", description: "Firmware-provided memory information is part of the early initialization path.", status: "Implemented", details: ["Memory-map initialization", "Reserved physical region awareness", "Foundation for physical page tracking"], href: "/docs/physical-memory" },
    ],
  },
  {
    title: "Memory management",
    eyebrow: "02 / Memory",
    description: "Separate physical-page ownership from virtual address-space translation and kernel allocation.",
    features: [
      { title: "Physical memory manager", description: "Tracks and allocates physical pages using a bitmap-based allocator.", status: "Implemented", details: ["Bitmap-based page allocation", "Next-fit allocation strategy", "Reserved physical-memory regions", "Physical page tracking", "Allocation and reclamation foundations"], href: "/docs/physical-memory" },
      { title: "Virtual memory manager", description: "Manages x86-64 page tables and kernel virtual mappings.", status: "Implemented", details: ["Four-level page tables", "CR3-based address-space management", "4 KiB pages, 2 MiB and 1 GiB huge pages", "Higher-half kernel mappings", "NX and W^X protection foundations", "MMIO mapping foundations and explicit memory types"], href: "/docs/virtual-memory" },
      { title: "Kernel heap", description: "Dynamic kernel allocation with ownership and synchronization concerns.", status: "In progress", details: ["Kernel dynamic allocation", "Concurrent allocation and reclamation work", "Resource lifetime validation", "Slab-style allocation remains a possible future improvement"], href: "/docs/kernel-heap" },
    ],
  },
  {
    title: "Execution & scheduling",
    eyebrow: "03 / Execution",
    description: "The machinery for creating runnable work, choosing a CPU, and coordinating task state.",
    features: [
      { title: "Preemptive scheduler", description: "A scheduler architecture with fair and real-time policy foundations.", status: "Implemented", details: ["Per-CPU scheduler structures", "Real-time FIFO and round-robin policies", "Fair scheduling using EEVDF", "Run queues, sleep queues, and timer-driven preemption", "CPU ownership tracking and idle-thread handling", "Remote wakeups, deferred wakeups, migration, and reaping foundations"], href: "/docs/scheduler" },
      { title: "Symmetric multiprocessing", description: "Multi-CPU execution, CPU-local state, and cross-CPU coordination.", status: "In progress", details: ["AP startup and per-CPU data structures", "Interprocessor interrupt coordination", "Raw spinlocks and cross-CPU synchronization", "TLB shootdown infrastructure", "Remote scheduling and task migration", "Stage 2C.24: unified all-AP timer-preemptive scheduling milestone"], href: "/docs/smp", note: "Stage 2C.24 is a maintainer-reported passing milestone, not an independently certified result." },
      { title: "Processes, threads & syscalls", description: "Kernel/user execution boundaries and a developing process interface.", status: "In progress", details: ["Kernel threads and user-mode execution foundations", "Ring 3 transition support", "ELF64 ET_EXEC loading foundation", "System-call interface", "Known syscall IDs: GET_PROCESS_INFO (3), THREAD_EXIT (4), PROCESS_EXIT (5)"], href: "/docs/processes-syscalls", note: "A complete userspace ecosystem, dynamic linker, and POSIX environment are not claimed." },
    ],
  },
  {
    title: "Hardware & devices",
    eyebrow: "04 / Hardware",
    description: "Hardware discovery, memory-mapped access, resource ownership, and the next layer of driver infrastructure.",
    features: [
      { title: "Device access foundation", description: "Low-level port I/O and MMIO primitives form the starting point for device drivers.", status: "In progress", details: ["x86 port I/O accessors", "MMIO accessors and mapping direction", "I/O-port and physical-resource ownership", "Memory ordering and cache-attribute requirements"], href: "/devices" },
      { title: "ACPI event handling", description: "ACPI integration supports hardware discovery and runtime event handling work.", status: "In progress", details: ["ACPI table discovery and uACPI integration direction", "Kernel API adapter", "SCI and GPE event handling", "Reported checkpoint: GPE.1 event delivery, W1C status clearing, AML processing, and runtime-enable restoration"], href: "/devices", note: "A specific SCI/GPE runtime checkpoint is maintainer-reported as passing; ACPI remains an active subsystem." },
      { title: "DMA & device drivers", description: "DMA and concrete storage, input, display, and networking drivers remain future development areas.", status: "Planned", details: ["DMA allocation, mapping, masks, alignment, and lifetime", "PCI/PCIe discovery", "AHCI/NVMe and USB host controllers", "Keyboard, mouse, graphics, audio, and network devices"], href: "/devices" },
    ],
  },
  {
    title: "User experience",
    eyebrow: "05 / Interface",
    description: "The long-term goal is a complete computing environment, not a permanently terminal-only kernel.",
    features: [
      { title: "Kernel console", description: "Text-oriented output and diagnostics for development and debugging.", status: "Implemented", details: ["Kernel console direction", "Text-based diagnostics", "Terminal-oriented debugging and interaction"], href: "/docs" },
      { title: "Native graphical environment", description: "A future display, window-management, and desktop experience designed as part of HUA OS.", status: "Planned", details: ["Framebuffer and graphics primitives", "Window management and input events", "Cursor, keyboard, and mouse interaction", "Desktop shell, launcher, file manager, and settings"], href: "/roadmap", note: "Conceptual roadmap only; these are not current OS screenshots or implemented capabilities." },
    ],
  },
];

export const allFeatures = featureGroups.flatMap((group) => group.features);
