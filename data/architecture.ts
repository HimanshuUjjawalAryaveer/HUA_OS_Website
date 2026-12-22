export type ArchitectureLayer = {
  id: string;
  number: string;
  title: string;
  description: string;
  href: string;
  responsibility: string;
};

export const architectureLayers: ArchitectureLayer[] = [
  { id: "hardware", number: "01", title: "Hardware", description: "Processors, physical memory, timers, and devices.", href: "/devices", responsibility: "Provides the execution resources and physical interfaces that the kernel must manage." },
  { id: "firmware", number: "02", title: "UEFI / Limine", description: "Firmware and bootloader hand-off.", href: "/docs/boot-process", responsibility: "Establishes the boot environment and transfers control to the kernel with platform information." },
  { id: "arch", number: "03", title: "Architecture foundation", description: "x86-64 entry, CPU state, interrupts, and low-level primitives.", href: "/docs/boot-process", responsibility: "Contains architecture-specific mechanisms that higher-level kernel subsystems build upon." },
  { id: "devices", number: "04", title: "Hardware access", description: "Port I/O, MMIO, ACPI, and resource management.", href: "/devices", responsibility: "Provides controlled access to device registers, platform description, and hardware resources." },
  { id: "pmm", number: "05", title: "Physical memory", description: "Physical page ownership and allocation.", href: "/docs/physical-memory", responsibility: "Tracks which physical pages are available, reserved, allocated, or ready for reclamation." },
  { id: "vmm", number: "06", title: "Virtual memory", description: "Address spaces and page-table mappings.", href: "/docs/virtual-memory", responsibility: "Translates virtual addresses to physical memory while enforcing mapping and protection rules." },
  { id: "heap", number: "07", title: "Kernel heap", description: "Dynamic allocation and object lifetime.", href: "/docs/kernel-heap", responsibility: "Builds dynamic kernel objects on top of the memory-management foundation." },
  { id: "interrupts", number: "08", title: "Interrupts & timers", description: "Asynchronous events and scheduling clocks.", href: "/docs/scheduler", responsibility: "Routes hardware and timer events while respecting interrupt-context constraints." },
  { id: "smp", number: "09", title: "SMP & CPU state", description: "Per-CPU ownership and cross-CPU coordination.", href: "/docs/smp", responsibility: "Coordinates processor startup, CPU-local data, IPIs, and cross-CPU operations." },
  { id: "sync", number: "10", title: "Synchronization", description: "Atomics, spinlocks, and ordering rules.", href: "/docs/smp", responsibility: "Protects shared state and defines how concurrent paths observe and modify resources." },
  { id: "scheduler", number: "11", title: "Scheduler", description: "Runnable tasks, sleep, wake, and CPU selection.", href: "/docs/scheduler", responsibility: "Chooses which thread runs and coordinates task state across CPUs." },
  { id: "process", number: "12", title: "Process & thread model", description: "Task lifecycle and execution context.", href: "/docs/processes-syscalls", responsibility: "Owns process and thread lifecycle, context, and relationships to address spaces." },
  { id: "syscall", number: "13", title: "System-call interface", description: "Controlled user-to-kernel entry.", href: "/docs/processes-syscalls", responsibility: "Defines a deliberate privilege boundary for supported kernel services." },
  { id: "elf", number: "14", title: "Executable loading", description: "ELF64 ET_EXEC loading foundation.", href: "/docs/processes-syscalls", responsibility: "Prepares executable images and mappings for user-mode execution." },
  { id: "user", number: "15", title: "User-mode environment", description: "Ring 3 execution and early userspace facilities.", href: "/docs/processes-syscalls", responsibility: "Runs unprivileged code behind the kernel/user boundary; a complete userspace is not claimed." },
  { id: "ui", number: "16", title: "Terminal & future GUI", description: "Diagnostics today; graphical environment on the roadmap.", href: "/roadmap", responsibility: "Provides human-facing interaction, starting with kernel diagnostics and evolving toward a native desktop." },
  { id: "apps", number: "17", title: "Applications", description: "Future application environment.", href: "/roadmap", responsibility: "Represents the long-term user-facing software ecosystem built on system services." },
];

export const subsystemRelations = [
  { from: "PMM", to: "VMM", label: "physical pages back mappings" },
  { from: "VMM", to: "Heap", label: "virtual allocation space" },
  { from: "CPU-local state", to: "Scheduler", label: "per-CPU run state" },
  { from: "Interrupts", to: "Scheduler", label: "preemption and timer events" },
  { from: "Synchronization", to: "PMM / VMM", label: "protect shared memory state" },
  { from: "Device layer", to: "ACPI", label: "platform discovery and events" },
  { from: "Process / threads", to: "VMM", label: "address-space association" },
  { from: "Process / threads", to: "Scheduler", label: "runnable task lifecycle" },
];
