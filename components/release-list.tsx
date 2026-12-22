"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDownToLine, ExternalLink, PackageOpen } from "lucide-react";

type Asset = { name: string; size: number; downloadUrl: string; contentType: string | null };
type Release = { name: string | null; tagName: string; publishedAt: string | null; prerelease: boolean; url: string; body: string | null; assets: Asset[] };

function formatBytes(bytes: number) { if (!bytes) return "Size unavailable"; const units = ["B", "KB", "MB", "GB"]; let size = bytes; let unit = 0; while (size >= 1024 && unit < units.length - 1) { size /= 1024; unit++; } return `${size.toFixed(unit > 1 ? 1 : 0)} ${units[unit]}`; }

export function ReleaseList() {
  const [releases, setReleases] = useState<Release[] | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  useEffect(() => { fetch("/api/releases").then(async (response) => { const payload = await response.json(); if (!response.ok) throw new Error(payload.message || "Release information unavailable."); return payload as { releases: Release[]; message?: string }; }).then((payload) => { setReleases(payload.releases); setMessage(payload.message ?? null); }).catch((error: Error) => { setReleases([]); setMessage(error.message); }); }, []);
  if (releases === null) return <div className="empty-release"><div className="loading-pulse" /><p>Checking published release information…</p></div>;
  if (!releases.length) { const unavailable = Boolean(message && (message.includes("temporarily unavailable") || message.includes("Unable to retrieve"))); return <div className="empty-release"><div className="empty-release-icon"><PackageOpen size={25} /></div><span className="eyebrow">{unavailable ? "Release feed unavailable" : "No published artifacts"}</span><h3>{unavailable ? "Release information could not be reached." : "HUA OS is actively under development."}</h3><p>{unavailable ? "No download links are displayed while release metadata is unavailable. Try again when the configured source can be reached." : "Official release images will be published here when they are ready. No ISO, checksum, signature, or download is presented until a real artifact is available."}</p>{message && <small>{message}</small>}<Link href="/development" className="text-link">View development status <ExternalLink size={14} /></Link></div>; }
  return <div className="release-list">{releases.map((release) => <article className="release-card" key={release.tagName}><div className="release-card-main"><div className="release-card-tags"><span className="release-tag">{release.prerelease ? "Pre-release" : "GitHub release"}</span><span className="release-date">{release.publishedAt ? new Date(release.publishedAt).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }) : "Publication date unavailable"}</span></div><h3>{release.name || release.tagName}</h3><p className="release-version">{release.tagName}</p>{release.body && <p className="release-body">{release.body.slice(0, 360)}{release.body.length > 360 ? "…" : ""}</p>}<a href={release.url} target="_blank" rel="noreferrer" className="text-link">Release notes <ExternalLink size={14} /></a></div><div className="release-assets">{release.assets.length ? release.assets.map((asset) => <a key={asset.name} href={asset.downloadUrl} className="release-asset"><span><ArrowDownToLine size={15} />{asset.name}</span><small>{formatBytes(asset.size)}</small></a>) : <div className="no-assets"><PackageOpen size={16} /> No downloadable assets attached</div>}</div></article>)}</div>;
}
