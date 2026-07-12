import type { ReactNode } from "react";
import { AlertTriangle, Inbox, LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";

export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center border-y bg-muted/25 px-4 py-12 text-center">
      <span className="mb-4 grid size-12 place-items-center rounded-full bg-secondary text-primary"><Inbox /></span>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center border-y bg-destructive/5 px-4 py-12 text-center" role="alert">
      <AlertTriangle className="mb-4 size-8 text-destructive" />
      <h3 className="text-lg font-semibold">Não foi possível carregar esta informação</h3>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">Verifique a ligação e tente novamente. O seu trabalho não foi perdido.</p>
      {onRetry ? <Button className="mt-5" variant="outline" onClick={onRetry}>Tentar novamente</Button> : null}
    </div>
  );
}

export function LoadingState({ label = "A carregar" }: { label?: string }) {
  return (
    <div className="flex min-h-64 items-center justify-center gap-3 text-sm font-medium text-muted-foreground" role="status">
      <LoaderCircle className="size-5 animate-spin" />
      {label}
    </div>
  );
}
