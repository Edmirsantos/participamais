import type { ReactNode } from "react";

import { cn } from "@/utils/cn";

export function Field({
  label,
  htmlFor,
  hint,
  error,
  required,
  className,
  children
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const descriptionId = hint || error ? `${htmlFor}-description` : undefined;
  return (
    <div className={cn("space-y-2", className)}>
      <label className="text-sm font-semibold" htmlFor={htmlFor}>
        {label}
        {required ? <span className="ml-1 text-destructive" aria-hidden="true">*</span> : null}
      </label>
      {children}
      {error ? (
        <p id={descriptionId} className="text-sm text-destructive" role="alert">{error}</p>
      ) : hint ? (
        <p id={descriptionId} className="text-xs leading-5 text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}
