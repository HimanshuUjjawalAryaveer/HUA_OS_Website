"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Command, Search, X } from "lucide-react";
import { docs } from "@/data/docs";

const index = [
  { title: "About HUA OS", description: "Project identity and engineering philosophy", href: "/about", keywords: "about project philosophy architecture x86-64" },
  { title: "Features", description: "Kernel capabilities and implementation status", href: "/features", keywords: "features pmm vmm scheduler smp syscall" },
  { title: "Architecture", description: "Explore the layered kernel architecture", href: "/architecture", keywords: "architecture dependency layers" },
  { title: "Development dashboard", description: "Current subsystem status and milestones", href: "/development", keywords: "progress status dashboard milestone" },
  { title: "Roadmap", description: "Future development phases", href: "/roadmap", keywords: "future planned roadmap graphics" },
  { title: "Downloads", description: "Published releases and artifacts", href: "/downloads", keywords: "download iso release artifact" },
  { title: "Build guide", description: "Development environment and QEMU workflow", href: "/build", keywords: "build qemu ubuntu nasm gcc limine" },
  { title: "Devices", description: "Hardware access, ACPI, DMA, and drivers", href: "/devices", keywords: "hardware drivers mmio dma acpi pci" },
  ...docs.map((doc) => ({ title: doc.title, description: doc.summary, href: `/docs/${doc.slug}`, keywords: `${doc.category} ${doc.status} ${doc.summary}` })),
];

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 7);
    return index.filter((item) => `${item.title} ${item.description} ${item.keywords}`.toLowerCase().includes(q)).slice(0, 9);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => { if (!open) setQuery(""); }, [open]);

  if (!open) return null;
  const navigate = (href: string) => { router.push(href); onClose(); };

  return (
    <div className="search-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="search-dialog" role="dialog" aria-modal="true" aria-label="Search HUA OS">
        <div className="search-input-row">
          <Search size={19} />
          <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search documentation, architecture, releases…" aria-label="Search query" />
          <button className="keycap" onClick={onClose} aria-label="Close search"><X size={15} /></button>
        </div>
        <div className="search-result-label">{query ? `${results.length} results` : "Quick access"}</div>
        <div className="search-results">
          {results.length ? results.map((item) => (
            <button className="search-result" key={item.href} onClick={() => navigate(item.href)}>
              <span className="search-result-icon"><Command size={15} /></span>
              <span className="search-result-copy"><strong>{item.title}</strong><small>{item.description}</small></span>
              <ArrowUpRight size={15} className="search-result-arrow" />
            </button>
          )) : <p className="search-empty">No matching pages. Try a subsystem name such as “SMP” or “memory”.</p>}
        </div>
        <div className="search-footer"><span><kbd>↵</kbd> Open page</span><span><kbd>esc</kbd> Close</span><span>Search is local to this website</span></div>
      </section>
    </div>
  );
}
