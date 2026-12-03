export type IssueStatus = "backlog" | "todo" | "in-progress" | "done" | "urgent";

const STATUS_STYLE: Record<IssueStatus, { dot: string; label: string }> = {
  backlog: { dot: "border border-dashed border-[#62666d]", label: "Backlog" },
  todo: { dot: "border border-[#8a8f98]", label: "Todo" },
  "in-progress": { dot: "border-2 border-[#f2c94c]", label: "In Progress" },
  done: { dot: "bg-[#5e6ad2]", label: "Done" },
  urgent: { dot: "bg-[#eb5757]", label: "Urgent" },
};

export function IssueBadge({ status, showLabel = true }: { status: IssueStatus; showLabel?: boolean }) {
  const cfg = STATUS_STYLE[status];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-white/[0.08] bg-[#141516] px-2 py-0.5 text-[11px] font-medium text-[#c9cdd4]">
      <span className={`h-2.5 w-2.5 rounded-full ${cfg.dot}`} />
      {showLabel && <span>{cfg.label}</span>}
    </span>
  );
}
