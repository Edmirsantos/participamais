import { BadgeCheck, Building2, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EventCard } from "@/features/events/components/event-card";
import { MapShell } from "@/features/organizations/components/map-shell";
import { ProjectCard } from "@/features/projects/components/project-card";
import { demoEvents, demoOrganizations, demoProjects } from "@/lib/demo-data";

export function generateStaticParams() { return demoOrganizations.map((item) => ({ id: item.id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> { const { id } = await params; const item = demoOrganizations.find((organization) => organization.id === id); return { title: item?.name ?? "Organização" }; }

export default async function OrganizationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const organization = demoOrganizations.find((item) => item.id === id);
  if (!organization) notFound();
  const events = demoEvents.filter((item) => item.organizationId === organization.id);
  const projects = demoProjects.filter((item) => item.organizationId === organization.id);
  return (
    <>
      <section className="border-b bg-card"><div className="content-grid py-10"><Link href="/organizacoes" className="text-sm font-medium text-primary hover:underline">← Voltar ao diretório</Link><div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-start"><span className="grid size-20 shrink-0 place-items-center rounded-lg bg-secondary font-display text-xl font-bold text-primary">{organization.acronym}</span><div><div className="flex flex-wrap items-center gap-2"><Badge variant="neutral">{organization.kind === "ngo" ? "ONG" : organization.kind === "public" ? "Instituição pública" : organization.kind === "academic" ? "Instituição académica" : "Associação"}</Badge>{organization.verified ? <Badge variant="success"><BadgeCheck className="size-3.5" />Verificada</Badge> : null}</div><h1 className="mt-3 text-3xl font-bold sm:text-4xl">{organization.name}</h1><p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="size-4 text-primary" />{organization.address}</p></div></div></div></section>
      <div className="content-grid grid gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <div><section><h2 className="text-2xl font-semibold">Sobre a organização</h2><p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground">{organization.description}</p><div className="mt-5 flex flex-wrap gap-2">{organization.areas.map((area) => <Badge key={area}>{area}</Badge>)}</div></section><section className="mt-10"><h2 className="text-2xl font-semibold">Localização</h2><div className="mt-4 min-h-80 overflow-hidden border-y sm:rounded-lg sm:border"><MapShell problems={[]} organizations={[organization]} /></div></section></div>
        <aside className="space-y-5 lg:sticky lg:top-24"><Card className="p-5"><Building2 className="size-5 text-primary" /><h2 className="mt-4 font-semibold">Contactos públicos</h2><dl className="mt-4 space-y-4 text-sm"><div><dt className="text-xs text-muted-foreground">Email</dt><dd className="mt-1"><a className="flex items-center gap-2 text-primary hover:underline" href={`mailto:${organization.email}`}><Mail className="size-4" />{organization.email}</a></dd></div><div><dt className="text-xs text-muted-foreground">Telefone</dt><dd className="mt-1"><a className="flex items-center gap-2 hover:text-primary" href={`tel:${organization.phone}`}><Phone className="size-4" />{organization.phone}</a></dd></div>{organization.website ? <div><dt className="text-xs text-muted-foreground">Website</dt><dd className="mt-1"><a className="flex items-center gap-2 text-primary hover:underline" href={organization.website} target="_blank" rel="noreferrer"><ExternalLink className="size-4" />Visitar website</a></dd></div> : null}</dl></Card><Button className="w-full" asChild><a href={`mailto:${organization.email}`}>Contactar organização</a></Button></aside>
      </div>
      {projects.length > 0 ? <section className="page-section border-y bg-card"><div className="content-grid"><h2 className="text-2xl font-semibold">Projetos em curso</h2><div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div></div></section> : null}
      {events.length > 0 ? <section className="page-section"><div className="content-grid"><h2 className="text-2xl font-semibold">Próximos eventos</h2><div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{events.map((event) => <EventCard key={event.id} event={event} />)}</div></div></section> : null}
    </>
  );
}
