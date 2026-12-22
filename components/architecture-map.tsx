"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Layers3 } from "lucide-react";
import { architectureLayers } from "@/data/architecture";
import { cx } from "@/lib/utils";

export function ArchitectureMap() {
  const [selected, setSelected] = useState(architectureLayers[10]);
  return (
    <div className="architecture-explorer">
      <div className="architecture-stack" aria-label="Interactive HUA OS architecture layers">
        <div className="architecture-stack-top"><Layers3 size={15} /><span>Layered system view</span><span className="architecture-stack-count">{architectureLayers.length} layers</span></div>
        <div className="architecture-layer-list">
          {architectureLayers.map((layer) => <button key={layer.id} onClick={() => setSelected(layer)} className={cx("architecture-layer", selected.id === layer.id && "architecture-layer-selected")} aria-pressed={selected.id === layer.id}>
            <span className="architecture-layer-number">{layer.number}</span><span className="architecture-layer-name">{layer.title}</span><span className="architecture-layer-desc">{layer.description}</span><span className="architecture-layer-indicator">{selected.id === layer.id ? "Selected" : "↗"}</span>
          </button>)}
        </div>
        <div className="architecture-stack-foot"><span>Lower layers provide mechanisms</span><span>Higher layers consume services ↑</span></div>
      </div>
      <aside className="architecture-inspector" aria-live="polite">
        <span className="eyebrow">Layer {selected.number} / 17</span>
        <h3>{selected.title}</h3>
        <p>{selected.responsibility}</p>
        <div className="inspector-meta"><span>Role in the system</span><span>{selected.description}</span></div>
        <Link href={selected.href} className="text-link">Open related documentation <ArrowRight size={15} /></Link>
        <div className="inspector-bottom"><span className="inspector-dot" /> Select any layer to inspect its role.</div>
      </aside>
    </div>
  );
}
