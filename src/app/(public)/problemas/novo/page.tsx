import { Eye, ShieldCheck, Users } from "lucide-react";
import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { ProblemForm } from "@/features/problems/components/problem-form";

export const metadata: Metadata = { title: "Reportar um problema" };

export default function NewProblemPage() {
  return (
    <>
      <PageHeader eyebrow="A sua voz conta" title="Reportar um problema da comunidade" description="Um relato claro ajuda a comunidade, organizações e especialistas a compreender a situação e procurar respostas." />
      <div className="content-grid grid gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
        <ProblemForm />
        <aside className="space-y-6 lg:sticky lg:top-24">
          {[{ icon: Eye, title: "Visível e acompanhável", text: "O relato recebe um estado público e pode ser ligado a eventos e projetos." }, { icon: Users, title: "Mais contexto", text: "Outras pessoas podem apoiar, comentar e sugerir ações concretas." }, { icon: ShieldCheck, title: "Privacidade primeiro", text: "Contactos e dados pessoais nunca são apresentados no relato público." }].map(({ icon: Icon, title, text }) => <div key={title} className="flex gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-md bg-secondary text-primary"><Icon className="size-4" /></span><div><h2 className="text-sm font-semibold">{title}</h2><p className="mt-1 text-xs leading-5 text-muted-foreground">{text}</p></div></div>)}
        </aside>
      </div>
    </>
  );
}
