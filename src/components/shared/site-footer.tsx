import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { Brand } from "@/components/shared/brand";

const groups = [
  {
    title: "Participar",
    links: [
      ["Reportar problema", "/problemas/novo"],
      ["Consultas públicas", "/consultas"],
      ["Inquéritos", "/inqueritos"],
      ["Eventos", "/eventos"]
    ]
  },
  {
    title: "Conhecer",
    links: [
      ["Organizações", "/organizacoes"],
      ["Projetos de impacto", "/projetos"],
      ["Revista científica", "/revista"]
    ]
  },
  {
    title: "Apoio",
    links: [
      ["Guia de inclusão", "/inclusao"],
      ["Sobre o Participa+", "/sobre"],
      ["Entrar", "/entrar"]
    ]
  }
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="content-grid grid gap-10 py-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-sm">
          <Brand />
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            Uma plataforma gratuita para transformar escuta comunitária em conhecimento, diálogo e ação em São Tomé e Príncipe.
          </p>
          <div className="mt-5 space-y-2 text-sm text-muted-foreground">
            <p className="flex items-center gap-2"><MapPin className="size-4 text-primary" />São Tomé e Príncipe</p>
            <p className="flex items-center gap-2"><Mail className="size-4 text-primary" />contacto@participamais.st</p>
            <p className="flex items-center gap-2"><Phone className="size-4 text-primary" />+239 222 00 00</p>
          </div>
        </div>
        {groups.map((group) => (
          <div key={group.title}>
            <h2 className="text-sm font-semibold">{group.title}</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {group.links.map(([label, href]) => (
                <li key={href}><Link className="transition-colors hover:text-primary" href={href}>{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t">
        <div className="content-grid flex flex-col gap-2 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Participa+. Serviço cívico gratuito.</p>
          <p>Privacidade · Termos · Acessibilidade</p>
        </div>
      </div>
    </footer>
  );
}
