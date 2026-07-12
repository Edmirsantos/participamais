import { cn } from "@/utils/cn";
import { clampPercentage } from "@/utils/format";

export function Progress({ value, className }: { value: number; className?: string }) {
  const normalized = clampPercentage(value);
  return (
    <div
      className={cn("h-2 w-full overflow-hidden rounded-full bg-muted", className)}
      role="progressbar"
      aria-valuenow={normalized}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="h-full rounded-full bg-accent transition-[width] duration-500" style={{ width: `${normalized}%` }} />
    </div>
  );
}
