"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, CircleAlert, Clock3, GitCommitHorizontal, PackageCheck, Workflow } from "lucide-react";

type BuildStatusData = {
  configured: boolean;
  available?: boolean;
  workflowName?: string;
  runNumber?: number;
  status?: string;
  conclusion?: string | null;
  branch?: string;
  commitSha?: string;
  commitMessage?: string | null;
  runUrl?: string;
  createdAt?: string;
  updatedAt?: string;
  artifact?: {
    name: string;
    sizeBytes: number;
    expiresAt: string;
    expired: boolean;
  } | null;
  message?: string;
};

function formatDate(value?: string) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function formatBytes(value: number) {
  if (value < 1024 * 1024) return `${(value / 1024).toFixed(0)} KiB`;
  return `${(value / (1024 * 1024)).toFixed(2)} MiB`;
}

function getStatusLabel(data: BuildStatusData) {
  if (data.status && data.status !== "completed") {
    return data.status.replaceAll("_", " ");
  }
  if (data.conclusion === "success") return "Build passed";
  if (data.conclusion) return `Build ${data.conclusion.replaceAll("_", " ")}`;
  return "Status unavailable";
}

function getStatusClass(data: BuildStatusData) {
  if (data.status && data.status !== "completed") return "status-progress";
  if (data.conclusion === "success") return "status-implemented";
  if (data.conclusion === "failure" || data.conclusion === "timed_out") return "status-not-started";
  return "status-planned";
}

export function BuildStatus() {
  const [data, setData] = useState<BuildStatusData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    fetch("/api/build-status", { cache: "no-store" })
      .then(async (response) => {
        const payload = (await response.json()) as BuildStatusData;
        if (!response.ok) throw new Error(payload.message || "Build information is temporarily unavailable.");
        return payload;
      })
      .then((payload) => {
        if (active) setData(payload);
      })
      .catch((reason: Error) => {
        if (active) setError(reason.message);
      });

    return () => {
      active = false;
    };
  }, []);

  if (error) {
    return (
      <div className="github-summary">
        <div className="github-summary-icon"><CircleAlert size={19} /></div>
        <div className="github-summary-main">
          <strong>Build information unavailable</strong>
          <p>{error}</p>
        </div>
        <a className="button button-secondary button-small" href="https://github.com/HimanshuUjjawalAryaveer/HUA-OS/actions" target="_blank" rel="noreferrer">
          Open Actions ↗
        </a>
      </div>
    );
  }

  if (!data) {
    return <div className="github-summary loading-state">Checking the latest GitHub Actions run…</div>;
  }

  if (!data.configured || !data.available) {
    return (
      <div className="github-summary">
        <div className="github-summary-icon"><Workflow size={19} /></div>
        <div className="github-summary-main">
          <strong>{data.configured ? "No build run available yet" : "Connect the source repository"}</strong>
          <p>{data.message || "The latest kernel build has not been reported yet."}</p>
        </div>
        <a className="button button-secondary button-small" href="https://github.com/HimanshuUjjawalAryaveer/HUA-OS/actions" target="_blank" rel="noreferrer">
          Open Actions ↗
        </a>
      </div>
    );
  }

  const successful = data.status === "completed" && data.conclusion === "success";

  return (
    <div className="github-summary" aria-live="polite">
      <div className="github-summary-icon">
        {successful ? <CheckCircle2 size={19} /> : data.status === "completed" ? <CircleAlert size={19} /> : <Clock3 size={19} />}
      </div>
      <div className="github-summary-main">
        <strong>{data.workflowName || "HUA OS Kernel Build"} · Run #{data.runNumber}</strong>
        <p>
          <span className={`status-badge ${getStatusClass(data)}`}>{getStatusLabel(data)}</span>
          {" · "}{data.branch || "unknown branch"}{" · "}{formatDate(data.updatedAt || data.createdAt)}
        </p>
        {data.commitSha ? (
          <div className="github-stats">
            <span><GitCommitHorizontal size={14} />{data.commitSha.slice(0, 7)}</span>
            {data.artifact ? (
              <span><PackageCheck size={14} />{data.artifact.expired ? "Artifact expired" : `${formatBytes(data.artifact.sizeBytes)} artifact`}</span>
            ) : (
              <span><PackageCheck size={14} />No artifact reported</span>
            )}
          </div>
        ) : null}
        {data.commitMessage ? <p>{data.commitMessage}</p> : null}
        {data.artifact && !data.artifact.expired ? <p>Artifact: {data.artifact.name} · expires {formatDate(data.artifact.expiresAt)}</p> : null}
      </div>
      <a className="button button-secondary button-small" href={data.runUrl || "https://github.com/HimanshuUjjawalAryaveer/HUA-OS/actions"} target="_blank" rel="noreferrer">
        View run ↗
      </a>
    </div>
  );
}
