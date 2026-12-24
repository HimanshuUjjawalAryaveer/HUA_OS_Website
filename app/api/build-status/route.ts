import { NextResponse } from "next/server";
import { getGithubRepo } from "@/lib/server-config";

export const dynamic = "force-dynamic";

const GITHUB_HEADERS = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "HUA-OS-Website",
};

type WorkflowRun = {
  id: number;
  name: string;
  run_number: number;
  status: string;
  conclusion: string | null;
  head_branch: string;
  head_sha: string;
  html_url: string;
  created_at: string;
  updated_at: string;
  head_commit?: { message?: string } | null;
};

type WorkflowRunsResponse = { workflow_runs?: WorkflowRun[] };
type Artifact = {
  name: string;
  size_in_bytes: number;
  expires_at: string;
  expired: boolean;
};

export async function GET() {
  const repo = getGithubRepo();
  if (!repo) {
    return NextResponse.json({
      configured: false,
      message: "Set HUA_OS_GITHUB_REPO to the verified owner/repository slug.",
    });
  }

  try {
    const [owner, repository] = repo.split("/");
    const workflowUrl = `https://api.github.com/repos/${owner}/${repository}/actions/workflows/kernel-build.yml/runs?branch=trunk&per_page=1`;
    const runsResponse = await fetch(workflowUrl, {
      headers: GITHUB_HEADERS,
      next: { revalidate: 60 },
    });

    if (!runsResponse.ok) {
      return NextResponse.json(
        {
          configured: true,
          available: false,
          message: `GitHub returned ${runsResponse.status}; build information is temporarily unavailable.`,
        },
        { status: 502 },
      );
    }

    const runsPayload = (await runsResponse.json()) as WorkflowRunsResponse;
    const latestRun = runsPayload.workflow_runs?.[0];

    if (!latestRun) {
      return NextResponse.json(
        {
          configured: true,
          available: false,
          message: "No kernel build runs have been recorded for the trunk branch yet.",
        },
        { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } },
      );
    }

    let artifact: {
      name: string;
      sizeBytes: number;
      expiresAt: string;
      expired: boolean;
    } | null = null;

    const artifactsResponse = await fetch(
      `https://api.github.com/repos/${owner}/${repository}/actions/runs/${latestRun.id}/artifacts?per_page=10`,
      {
        headers: GITHUB_HEADERS,
        next: { revalidate: 60 },
      },
    );

    if (artifactsResponse.ok) {
      const artifactsPayload = (await artifactsResponse.json()) as { artifacts?: Artifact[] };
      const latestArtifact = artifactsPayload.artifacts?.[0];
      if (latestArtifact) {
        artifact = {
          name: latestArtifact.name,
          sizeBytes: latestArtifact.size_in_bytes,
          expiresAt: latestArtifact.expires_at,
          expired: latestArtifact.expired,
        };
      }
    }

    return NextResponse.json(
      {
        configured: true,
        available: true,
        workflowName: latestRun.name,
        runNumber: latestRun.run_number,
        status: latestRun.status,
        conclusion: latestRun.conclusion,
        branch: latestRun.head_branch,
        commitSha: latestRun.head_sha,
        commitMessage: latestRun.head_commit?.message ?? null,
        runUrl: latestRun.html_url,
        createdAt: latestRun.created_at,
        updatedAt: latestRun.updated_at,
        artifact,
      },
      { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } },
    );
  } catch {
    return NextResponse.json(
      {
        configured: true,
        available: false,
        message: "Unable to retrieve GitHub Actions information right now.",
      },
      { status: 502 },
    );
  }
}
