"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Brand } from "@/components/shared/brand";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

const primaryNavigation = [
  { href: "/problemas", label: "Problemas" },
  { href: "/organizacoes", label: "Organizações" },
  { href: "/eventos", label: "Eventos" },
  { href: "/revista", label: "Revista" },
  { href: "/projetos", label: "Projetos" }
] as const;

const secondaryNavigation = [
  { href: "/streaming", label: "Direto e vídeos" },
  { href: "/consultas", label: "Consultas públicas" },
  { href: "/inqueritos", label: "Inquéritos" },
  { href: "/inclusao", label: "Guia de inclusão" },
  { href: "/sobre", label: "Sobre" }
] as const;

function NavigationLink({ href, label, onNavigate }: { href: string; label: string; onNavigate?: () => void }) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
        active && "bg-secondary text-primary"
      )}
    >
      {label}
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="content-grid flex h-16 items-center gap-4">
        <Brand className="mr-auto" />
        <nav className="hidden items-center lg:flex" aria-label="Navegação principal">
          {primaryNavigation.map((item) => <NavigationLink key={item.href} {...item} />)}
        </nav>
        <div className="hidden items-center gap-1 sm:flex">
          <ThemeToggle />
          <Button variant="ghost" asChild><Link href="/entrar">Entrar</Link></Button>
          <Button variant="accent" asChild><Link href="/problemas/novo">Reportar problema</Link></Button>
        </div>
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Abrir menu"><Menu /></Button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/35 backdrop-blur-sm data-[state=open]:animate-in" />
            <Dialog.Content className="fixed inset-y-0 right-0 z-50 w-[min(88vw,22rem)] border-l bg-background p-5 shadow-lift focus:outline-none">
              <div className="flex items-center justify-between">
                <Dialog.Title asChild><Brand /></Dialog.Title>
                <Dialog.Close asChild><Button variant="ghost" size="icon" aria-label="Fechar menu"><X /></Button></Dialog.Close>
              </div>
              <nav className="mt-8 flex flex-col gap-1" aria-label="Navegação móvel">
                {[...primaryNavigation, ...secondaryNavigation].map((item) => (
                  <NavigationLink key={item.href} {...item} onNavigate={() => setOpen(false)} />
                ))}
              </nav>
              <div className="mt-8 grid gap-3 border-t pt-6">
                <Button variant="accent" asChild><Link href="/problemas/novo" onClick={() => setOpen(false)}>Reportar problema</Link></Button>
                <Button variant="outline" asChild><Link href="/entrar" onClick={() => setOpen(false)}>Entrar na plataforma</Link></Button>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm text-muted-foreground">Aparência</span><ThemeToggle />
                </div>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
