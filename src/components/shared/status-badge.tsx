import { Circle } from "lucide-react";

import { Badge, type BadgeProps } from "@/components/ui/badge";
import type { EventStatus, ProblemStatus } from "@/types/domain";

const labels: Record<ProblemStatus | EventStatus, string> = {
  open: "Aberto",
  in_debate: "Em debate",
  in_progress: "Em curso",
  resolved: "Resolvido",
  upcoming: "Brevemente",
  live: "Em direto",
  completed: "Concluído",
  cancelled: "Cancelado"
};

const variants: Record<ProblemStatus | EventStatus, NonNullable<BadgeProps["variant"]>> = {
  open: "default",
  in_debate: "warning",
  in_progress: "neutral",
  resolved: "success",
  upcoming: "default",
  live: "danger",
  completed: "success",
  cancelled: "neutral"
};

export function StatusBadge({ status }: { status: ProblemStatus | EventStatus }) {
  return (
    <Badge variant={variants[status]}>
      <Circle aria-hidden="true" className="size-1.5 fill-current" />
      {labels[status]}
    </Badge>
  );
}
