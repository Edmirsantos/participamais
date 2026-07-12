const data = [
  { month: "Fev", reports: 58, participation: 42 },
  { month: "Mar", reports: 66, participation: 51 },
  { month: "Abr", reports: 54, participation: 62 },
  { month: "Mai", reports: 72, participation: 68 },
  { month: "Jun", reports: 81, participation: 76 },
  { month: "Jul", reports: 88, participation: 84 }
];

export function ParticipationChart() {
  return <div><div className="mb-5 flex flex-wrap gap-4 text-xs text-muted-foreground"><span className="flex items-center gap-2"><span className="size-2.5 rounded-sm bg-primary" />Relatos</span><span className="flex items-center gap-2"><span className="size-2.5 rounded-sm bg-accent" />Participação</span></div><div className="grid h-64 grid-cols-6 items-end gap-3 border-b border-l px-3 pt-4" aria-label="Evolução mensal de relatos e participação">{data.map((item) => <div key={item.month} className="flex h-full min-w-0 flex-col justify-end gap-1"><div className="flex flex-1 items-end justify-center gap-1"><span className="w-[35%] max-w-5 rounded-t-sm bg-primary transition-[height]" style={{ height: `${item.reports}%` }} title={`${item.month}: ${item.reports} relatos`} /><span className="w-[35%] max-w-5 rounded-t-sm bg-accent transition-[height]" style={{ height: `${item.participation}%` }} title={`${item.month}: índice ${item.participation}`} /></div><p className="h-7 pt-2 text-center text-[10px] text-muted-foreground">{item.month}</p></div>)}</div></div>;
}
