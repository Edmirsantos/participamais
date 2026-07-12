import { Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { ProblemsExplorer } from "@/features/problems/components/problems-explorer";
import { demoOrganizations, demoProblems } from "@/lib/demo-data";

export const metadata: Metadata = { title: "Problemas da comunidade", description: "Explore, filtre e acompanhe problemas reportados pelas comunidades de STP." };

export default async function ProblemsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  return (
    <>
      <PageHeader eyebrow="Mapa comunitário" title="Problemas reportados" description="Relatos públicos organizados por tema, distrito e estado de acompanhamento." action={<Button variant="accent" asChild><Link href="/problemas/novo"><Plus />Reportar problema</Link></Button>} />
      <ProblemsExplorer problems={demoProblems} organizations={demoOrganizations} initialQuery={q ?? ""} />
    </>
  );
}
