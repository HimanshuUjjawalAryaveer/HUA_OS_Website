import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Feature } from "@/data/features";
import { StatusBadge } from "@/components/status-badge";

export function FeatureCard({ feature }: { feature: Feature }) {
  return <article className="feature-card"><div className="feature-card-top"><StatusBadge status={feature.status} small />{feature.href && <Link href={feature.href} aria-label={`Read about ${feature.title}`} className="arrow-link"><ArrowUpRight size={16} /></Link>}</div><h3>{feature.title}</h3><p>{feature.description}</p><ul>{feature.details.slice(0, 4).map((detail) => <li key={detail}>{detail}</li>)}</ul>{feature.note && <div className="feature-note">{feature.note}</div>}</article>;
}
