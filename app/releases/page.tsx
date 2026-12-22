import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ReleaseList } from "@/components/release-list";

export const metadata: Metadata = { alternates: { canonical: "/releases" }, title: "Release history", description: "Published HUA OS release history and downloadable assets." };

export default function ReleasesPage() {
  return <div className="page-shell shell"><PageHero eyebrow="RELEASE HISTORY / 06" title="A release record you can verify." description="Release notes, artifacts, and publication dates are sourced from the configured project release feed." /><section className="section-inline"><ReleaseList /></section><p className="source-disclaimer">No release channels are invented. Stable, beta, development, or experimental labels appear only when present in the release metadata.</p></div>;
}
