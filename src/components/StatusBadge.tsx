import { STATUS_META, JobStatus } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export const StatusBadge = ({ status, className }: { status: JobStatus; className?: string }) => {
  const meta = STATUS_META[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium",
        meta.color,
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", meta.dot)} />
      {meta.label}
    </span>
  );
};
