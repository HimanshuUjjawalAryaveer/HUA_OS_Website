import type { Status } from "@/data/features";
import { cx } from "@/lib/utils";

const styles: Record<Status, string> = {
  Implemented: "status-implemented",
  "Reported passing": "status-reported",
  "In progress": "status-progress",
  Planned: "status-planned",
  "Not started": "status-not-started",
};

export function StatusBadge({ status, small = false }: { status: Status; small?: boolean }) {
  return <span className={cx("status-badge", styles[status], small && "status-badge-small")}>{status}</span>;
}
