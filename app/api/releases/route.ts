import { NextResponse } from "next/server";
import { getGithubRepo } from "@/lib/server-config";

export const dynamic = "force-dynamic";

type GitHubRelease = {
  name: string | null;
  tag_name: string;
  published_at: string | null;
  prerelease: boolean;
  html_url: string;
  body: string | null;
  assets?: Array<{ name: string; size: number; browser_download_url: string; content_type: string | null }>;
};


export async function GET() {
  const repo = getGithubRepo();
  if (!repo) return NextResponse.json({ releases: [], message: "Official repository is not configured. No download artifacts are available in this website snapshot." });

  try {
    const response = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=20`, {
      headers: { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "HUA-OS-Website" },
      next: { revalidate: 120 },
    });
    if (!response.ok) return NextResponse.json({ releases: [], message: `GitHub returned ${response.status}; release metadata is temporarily unavailable.` }, { status: 502 });
    const raw = await response.json() as GitHubRelease[];
    const releases = raw.map((release) => ({
      name: release.name,
      tagName: release.tag_name,
      publishedAt: release.published_at,
      prerelease: release.prerelease,
      url: release.html_url,
      body: release.body,
      assets: (release.assets ?? []).map((asset) => ({ name: asset.name, size: asset.size, downloadUrl: asset.browser_download_url, contentType: asset.content_type })),
    }));
    return NextResponse.json({ releases, message: releases.length ? undefined : "The configured repository has no public GitHub releases yet." }, { headers: { "Cache-Control": "public, s-maxage=120, stale-while-revalidate=300" } });
  } catch {
    return NextResponse.json({ releases: [], message: "Unable to retrieve release metadata right now." }, { status: 502 });
  }
}
