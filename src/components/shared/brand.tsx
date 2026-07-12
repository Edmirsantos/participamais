import Link from "next/link";
import { MessagesSquare } from "lucide-react";

import { cn } from "@/utils/cn";

export function Brand({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2.5 rounded-sm", className)} aria-label="Participa+, início">
      <span className="grid size-9 place-items-center rounded-md bg-primary text-primary-foreground shadow-sm">
        <MessagesSquare aria-hidden="true" className="size-5" strokeWidth={2.2} />
      </span>
      {!compact ? (
        <span className="font-display text-xl font-bold text-foreground">
          Participa<span className="text-primary">+</span>
        </span>
      ) : null}
    </Link>
  );
}
