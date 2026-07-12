import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { ArticleCard } from "@/features/magazine/components/article-card";
import { MagazineExplorer } from "@/features/magazine/components/magazine-explorer";
import { demoArticles } from "@/lib/demo-data";

export const metadata: Metadata = {
  title: "Revista científica",
  description:
    "Ciência, conhecimento local e investigação explicados de forma clara."
};
export default function MagazinePage() {
  return (
    <>
      <PageHeader
        eyebrow="Revista Participa+"
        title="Ciência próxima das comunidades"
        description="Artigos revistos pela equipa editorial sobre ambiente, saúde, inclusão, tecnologia e sociedade em São Tomé e Príncipe."
      />
      <div className="content-grid py-10">
        <ArticleCard article={demoArticles[0]!} featured priority />
        <div className="mt-12">
          <h2 className="text-2xl font-semibold">Todos os artigos</h2>
          <MagazineExplorer articles={demoArticles} />
        </div>
      </div>
    </>
  );
}
