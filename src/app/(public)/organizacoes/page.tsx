import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { OrganizationsExplorer } from "@/features/organizations/components/organizations-explorer";
import { demoOrganizations, demoProblems } from "@/lib/demo-data";

export const metadata: Metadata = { title: "Organizações", description: "Diretório e mapa de organizações ativas em São Tomé e Príncipe." };

export default function OrganizationsPage() {
  return <><PageHeader eyebrow="Diretório nacional" title="Organizações que trabalham em STP" description="Encontre associações, ONGs, instituições públicas e centros de conhecimento por distrito e área de atuação." /><OrganizationsExplorer organizations={demoOrganizations} problems={demoProblems} /></>;
}
