import { Skeleton } from "@/components/ui/skeleton";

export default function GlobalLoading() { return <div className="content-grid py-10" role="status" aria-label="A carregar conteúdo"><Skeleton className="h-8 w-2/5" /><Skeleton className="mt-3 h-5 w-3/5" /><div className="mt-8 grid gap-5 md:grid-cols-3"><Skeleton className="h-72" /><Skeleton className="h-72" /><Skeleton className="h-72" /></div></div>; }
