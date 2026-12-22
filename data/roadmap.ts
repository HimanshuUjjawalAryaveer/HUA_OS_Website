export type RoadmapItem = { title: string; description?: string; status: "Reported passing" | "Implemented" | "In progress" | "Planned" | "Not started" };
export type RoadmapPhase = { number: string; title: string; subtitle: string; items: RoadmapItem[] };

export const roadmap: RoadmapPhase[] = [
  { number: "01", title: "Foundation", subtitle: "Boot and kernel fundamentals", items: [
    { title: "UEFI boot and Limine hand-off", status: "Implemented" },
    { title: "Kernel entry and memory-map handling", status: "Implemented" },
    { title: "Physical memory manager", status: "Implemented" },
    { title: "Virtual memory and page tables", status: "Implemented" },
    { title: "Kernel allocation and reclamation", status: "In progress" },
  ] },
  { number: "02", title: "Core kernel", subtitle: "Execution, threads, and user/kernel boundaries", items: [
    { title: "Interrupt and timer infrastructure", status: "Implemented" },
    { title: "Thread and process lifecycle", status: "In progress" },
    { title: "System-call interface", status: "In progress" },
    { title: "ELF64 executable loading", status: "In progress" },
    { title: "Expanded user-mode environment", status: "Planned" },
  ] },
  { number: "03", title: "Multiprocessing", subtitle: "Concurrent execution across processors", items: [
    { title: "AP initialization and per-CPU state", status: "Implemented" },
    { title: "Cross-CPU synchronization and IPI coordination", status: "Implemented" },
    { title: "Multi-CPU timer-driven preemption", status: "Reported passing", description: "Stage 2C.24 — unified all-AP timer-preemptive scheduling, as reported by the maintainer." },
    { title: "Continued SMP reliability and stress testing", status: "In progress" },
  ] },
  { number: "04", title: "Device foundation", subtitle: "Build reliable hardware access before broad drivers", items: [
    { title: "Port I/O and MMIO accessors", status: "In progress" },
    { title: "Device resource ownership", status: "In progress" },
    { title: "ACPI discovery and runtime events", status: "In progress" },
    { title: "DMA allocation and mapping", status: "Planned" },
    { title: "PCI / PCIe discovery", status: "Planned" },
    { title: "Storage, USB, display, and input drivers", status: "Planned" },
  ] },
  { number: "05", title: "System services", subtitle: "The shared services applications will rely on", items: [
    { title: "Device discovery and management", status: "Planned" },
    { title: "Storage and filesystem infrastructure", status: "Planned" },
    { title: "Input subsystem and system services", status: "Planned" },
    { title: "Networking and audio foundations", status: "Planned" },
  ] },
  { number: "06", title: "Graphics", subtitle: "A native graphical environment", items: [
    { title: "Framebuffer and graphics primitives", status: "Planned" },
    { title: "Keyboard, mouse, and event handling", status: "Planned" },
    { title: "Window management and desktop shell", status: "Planned" },
    { title: "Launcher, file manager, and system settings", status: "Planned" },
  ] },
  { number: "07", title: "Higher-level environment", subtitle: "A growing independent computing experience", items: [
    { title: "Application environment and developer tools", status: "Planned" },
    { title: "System utilities and monitoring", status: "Planned" },
    { title: "Broader hardware support", status: "Planned" },
  ] },
];
