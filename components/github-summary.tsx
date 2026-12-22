"use client";

import { useEffect, useState } from "react";
import { Activity, GitFork, Star } from "lucide-react";
import { GithubMark } from "@/components/github-mark";

type RepoSummary = { configured: boolean; name?: string; description?: string | null; stars?: number; forks?: number; openIssues?: number; url?: string; message?: string };

export function GitHubSummary() {
  const [data, setData] = useState<RepoSummary | null>(null);
  useEffect(() => { fetch("/api/github").then(async (response) => { const payload = await response.json(); if (!response.ok) throw new Error(payload.message || "Repository information is temporarily unavailable."); return payload as RepoSummary; }).then(setData).catch((error: Error) => setData({ configured: true, message: error.message })); }, []);
  if (!data) return <div className="github-summary loading-state">Checking repository configuration…</div>;
  if (!data.configured) return <div className="github-summary"><div className="github-summary-icon"><GithubMark size={19} /></div><div><strong>Connect the source repository</strong><p>Set <code>HUA_OS_GITHUB_REPO</code> to display live repository statistics and its verified URL.</p></div><span className="config-state">Not configured</span></div>;
  if (!data.url) return <div className="github-summary"><div className="github-summary-icon"><GithubMark size={19} /></div><div><strong>Repository information unavailable</strong><p>{data.message || "The configured repository metadata could not be loaded."}</p></div></div>;
  return <div className="github-summary"><div className="github-summary-icon"><GithubMark size={19} /></div><div className="github-summary-main"><strong>{data.name}</strong><p>{data.description || "No repository description has been published."}</p><div className="github-stats"><span><Star size={14} />{data.stars?.toLocaleString() ?? "—"} stars</span><span><GitFork size={14} />{data.forks?.toLocaleString() ?? "—"} forks</span><span><Activity size={14} />{data.openIssues?.toLocaleString() ?? "—"} open issues</span></div></div><a className="button button-secondary button-small" href={data.url} target="_blank" rel="noreferrer">Open repository ↗</a></div>;
}
