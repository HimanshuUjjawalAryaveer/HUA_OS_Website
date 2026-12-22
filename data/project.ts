export const project = {
  name: "HUA OS",
  tagline: "Engineering a Modern Operating System.",
  description:
    "A modern x86-64 operating system built from the ground up, exploring kernel architecture, memory management, multiprocessing, scheduling, hardware interaction, and the foundations of a complete computing environment.",
  statement: "Built from the ground up. Engineered with purpose. Designed to evolve.",
  architecture: "Modular-monolithic",
  target: "x86-64",
  languages: ["C", "NASM Assembly"],
  boot: "UEFI · Limine",
  environment: "QEMU · OVMF",
  principles: [
    { title: "Correctness before breadth", description: "Build reliable subsystem contracts before expanding the feature surface." },
    { title: "Explicit ownership", description: "Make resource ownership, lifetime, and synchronization visible in the design." },
    { title: "Isolation by design", description: "Keep address spaces, privilege levels, and subsystem responsibilities clearly separated." },
    { title: "Concurrency as a first principle", description: "Treat CPU-local state, lock ordering, and cross-CPU coordination as core architecture." },
    { title: "Defensive engineering", description: "Validate inputs, handle failure paths, and test the boundaries between components." },
    { title: "Document the invariants", description: "Explain not only what a subsystem does, but which assumptions must always hold." },
  ],
};

export const primaryNavigation = [
  { label: "About", href: "/about" },
  { label: "Features", href: "/features" },
  { label: "Architecture", href: "/architecture" },
  { label: "Documentation", href: "/docs" },
  { label: "Development", href: "/development" },
  { label: "Roadmap", href: "/roadmap" },
];

export const footerNavigation = [
  { label: "Downloads", href: "/downloads" },
  { label: "Releases", href: "/releases" },
  { label: "Devices", href: "/devices" },
  { label: "Build guide", href: "/build" },
  { label: "Contact", href: "/contact" },
];
