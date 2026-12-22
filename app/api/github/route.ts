import { NextResponse } from "next/server";
import { getGithubRepo } from "@/lib/server-config";

export const dynamic = "force-dynamic";


export async function GET() {
  const repo = getGithubRepo();
  if (!repo) return NextResponse.json({ configured: false, message: "Set HUA_OS_GITHUB_REPO to the verified owner/repository slug." });

  try {
    const response = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "HUA-OS-Website" },
      next: { revalidate: 300 },
    });
    if (!response.ok) return NextResponse.json({ configured: true, message: `GitHub returned ${response.status}; repository metadata is temporarily unavailable.` }, { status: 502 });
    const data = await response.json();
    return NextResponse.json({
      configured: true,
      name: data.full_name,
      description: data.description,
      stars: data.stargazers_count,
      forks: data.forks_count,
      openIssues: data.open_issues_count,
      url: data.html_url,
    }, { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } });
  } catch {
    return NextResponse.json({ configured: true, message: "Unable to retrieve repository metadata right now." }, { status: 502 });
  }
}
