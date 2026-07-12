import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { ModerationQueue } from "@/features/admin/components/moderation-queue";
import type { ModerationItem } from "@/features/admin/types";

const items: ModerationItem[] = [
  { id: "mod-1", entityType: "problem", title: "Relato com contacto pessoal no texto", reason: "Possível exposição de número de telefone", reportedAt: "2026-07-12T10:30:00.000Z", priority: "high" },
  { id: "mod-2", entityType: "comment", title: "Comentário sinalizado por linguagem ofensiva", reason: "Denúncia de dois utilizadores", reportedAt: "2026-07-12T09:15:00.000Z", priority: "high" },
  { id: "mod-3", entityType: "article", title: "Saúde comunitária e prevenção sazonal", reason: "Revisão editorial antes da publicação", reportedAt: "2026-07-11T16:40:00.000Z", priority: "medium" },
  { id: "mod-4", entityType: "organization", title: "Associação Jovem de Lobata", reason: "Validação de contactos e documentação", reportedAt: "2026-07-10T14:10:00.000Z", priority: "low" }
];

export default function ModerationPage() { return <div className="mx-auto max-w-6xl"><DashboardPageHeader title="Moderação" description="Analise conteúdos sinalizados com contexto, decisão registada e feedback consistente." /><ModerationQueue initialItems={items} /></div>; }
