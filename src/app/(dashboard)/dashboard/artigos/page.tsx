import { BookOpenText, Eye, FileEdit, MessageCircle } from "lucide-react";

import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { StatCard } from "@/components/shared/stat-card";
import { ArticleManager } from "@/features/magazine/components/article-manager";
import { demoArticles } from "@/lib/demo-data";

export default function ArticlesManagementPage() { return <div className="mx-auto max-w-7xl"><DashboardPageHeader title="Revista científica" description="Escreva, reveja e publique conteúdos de divulgação científica e conhecimento local." /><div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard label="Publicados" value="28" detail="3 este mês" icon={BookOpenText} /><StatCard label="Em revisão" value="5" detail="Tempo médio: 3 dias" icon={FileEdit} tone="green" /><StatCard label="Leituras" value="12 840" detail="+18% este mês" icon={Eye} /><StatCard label="Comentários" value="184" detail="6 por moderar" icon={MessageCircle} tone="neutral" /></div><ArticleManager articles={demoArticles} /></div>; }
