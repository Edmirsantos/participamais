"use client";

import {
  BarChart3,
  BookOpenText,
  Building2,
  CalendarDays,
  ClipboardList,
  FileText,
  LayoutDashboard,
  MessageSquareText,
  Radio,
  ShieldCheck,
  UserRound,
  UsersRound,
  Vote
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Brand } from "@/components/shared/brand";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/utils/cn";

const groups = [
  {
    label: "A minha participação",
    items: [
      { href: "/dashboard", label: "Visão geral", icon: LayoutDashboard, exact: true },
      { href: "/dashboard/problemas", label: "Meus relatos", icon: MessageSquareText },
      { href: "/dashboard/perfil", label: "Perfil", icon: UserRound }
    ]
  },
  {
    label: "Gestão",
    items: [
      { href: "/dashboard/organizacao", label: "Organização", icon: Building2 },
      { href: "/dashboard/eventos", label: "Eventos", icon: CalendarDays },
      { href: "/dashboard/streaming", label: "Transmissões", icon: Radio },
      { href: "/dashboard/consultas", label: "Consultas", icon: Vote },
      { href: "/dashboard/artigos", label: "Revista", icon: BookOpenText },
      { href: "/dashboard/especialista", label: "Especialista", icon: FileText }
    ]
  },
  {
    label: "Administração",
    items: [
      { href: "/dashboard/admin", label: "Controlo global", icon: ShieldCheck, exact: true },
      { href: "/dashboard/admin/inqueritos", label: "Inquéritos", icon: ClipboardList },
      { href: "/dashboard/admin/moderacao", label: "Moderação", icon: UsersRound },
      { href: "/dashboard/admin/relatorios", label: "Relatórios", icon: BarChart3 }
    ]
  }
] as const;

export function DashboardSidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r bg-card lg:flex lg:flex-col">
      <div className="flex h-16 items-center border-b px-5"><Brand /></div>
      <nav className="flex-1 overflow-y-auto px-3 py-5" aria-label="Navegação do painel">
        {groups.map((group) => <div className="mb-6" key={group.label}><p className="mb-2 px-3 text-[11px] font-bold uppercase text-muted-foreground" style={{ letterSpacing: "0.08em" }}>{group.label}</p><div className="space-y-1">{group.items.map((item) => { const active = "exact" in item && item.exact ? pathname === item.href : pathname.startsWith(item.href); const Icon = item.icon; return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={cn("flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", active && "bg-secondary text-primary")}><Icon className="size-4" />{item.label}{item.href.endsWith("moderacao") ? <Badge variant="danger" className="ml-auto h-5 px-1.5">7</Badge> : null}</Link>; })}</div></div>)}
      </nav>
      <div className="border-t p-4"><div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">AC</span><div className="min-w-0"><p className="truncate text-sm font-semibold">Ana da Costa</p><p className="truncate text-xs text-muted-foreground">Conta de demonstração</p></div></div></div>
    </aside>
  );
}

const mobileItems = [
  { href: "/dashboard", label: "Início", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/problemas", label: "Relatos", icon: MessageSquareText },
  { href: "/dashboard/eventos", label: "Eventos", icon: CalendarDays },
  { href: "/dashboard/admin", label: "Admin", icon: ShieldCheck },
  { href: "/dashboard/perfil", label: "Perfil", icon: UserRound }
] as const;

export function DashboardMobileNavigation() {
  const pathname = usePathname();
  return <nav className="fixed inset-x-0 bottom-0 z-50 grid h-16 grid-cols-5 border-t bg-card/98 px-1 pb-[env(safe-area-inset-bottom)] lg:hidden" aria-label="Navegação móvel do painel">{mobileItems.map((item) => { const active = "exact" in item && item.exact ? pathname === item.href : pathname.startsWith(item.href); const Icon = item.icon; return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={cn("flex min-w-0 flex-col items-center justify-center gap-1 text-[10px] font-medium text-muted-foreground", active && "text-primary")}><Icon className="size-5" /><span className="truncate">{item.label}</span></Link>; })}</nav>;
}
