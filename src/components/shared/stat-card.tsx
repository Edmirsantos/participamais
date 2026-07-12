import type { LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";

export function StatCard({ label, value, detail, icon: Icon, tone = "blue" }: { label: string; value: string; detail: string; icon: LucideIcon; tone?: "blue" | "green" | "neutral" }) {
  const toneClasses = {
    blue: "bg-primary/10 text-primary",
    green: "bg-accent/20 text-emerald-800 dark:text-accent",
    neutral: "bg-muted text-muted-foreground"
  } as const;
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className="mt-2 text-3xl font-bold tabular-nums">{value}</p>
          <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
        </div>
        <span className={`grid size-10 shrink-0 place-items-center rounded-md ${toneClasses[tone]}`}><Icon className="size-5" /></span>
      </div>
    </Card>
  );
}
