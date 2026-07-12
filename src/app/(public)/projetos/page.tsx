import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { ProjectCard } from "@/features/projects/components/project-card";
import { demoProjects } from "@/lib/demo-data";

export const metadata: Metadata = {
  title: "Projetos de impacto",
  description:
    "Projetos ligados a problemas reportados, com objetivos e métricas públicas."
};
export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Da escuta à ação"
        title="Projetos de impacto"
        description="Acompanhe iniciativas que respondem aos problemas das comunidades, com responsáveis, objetivos, ODS e progresso mensurável."
      />
      <div className="content-grid py-10">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {demoProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              priority={index === 0}
            />
          ))}
        </div>
      </div>
    </>
  );
}
