import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() { return <div role="status" aria-label="A carregar painel"><Skeleton className="h-8 w-64" /><Skeleton className="mt-3 h-4 w-96 max-w-full" /><div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{Array.from({ length: 4 }).map((_, index) => <Skeleton key={index} className="h-32" />)}</div><div className="mt-6 grid gap-6 xl:grid-cols-2"><Skeleton className="h-96" /><Skeleton className="h-96" /></div></div>; }
