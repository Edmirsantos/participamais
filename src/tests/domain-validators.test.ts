import { describe, expect, it } from "vitest";

import { moderationDecisionSchema } from "@/features/admin/validators";
import { signInSchema, signUpSchema } from "@/features/auth/validators";
import { consultationResponseSchema, consultationSchema } from "@/features/consultations/validators";
import { surveyResponseSchema, surveySchema } from "@/features/surveys/validators";
import { eventSchema } from "@/features/events/validators";
import { articleSchema } from "@/features/magazine/validators";
import { organizationSchema } from "@/features/organizations/validators";
import { projectSchema } from "@/features/projects/validators";
import { chatMessageSchema, liveKitTokenSchema } from "@/features/streaming/validators";

describe("domain validators", () => {
  it("validates authentication and consent", () => {
    expect(signInSchema.safeParse({ email: "ana@example.st", password: "segura123" }).success).toBe(true);
    expect(signInSchema.safeParse({ email: "invalido", password: "123" }).success).toBe(false);
    expect(signUpSchema.safeParse({ email: "ana@example.st", password: "segura123", displayName: "Ana Costa", district: "Lembá", acceptedTerms: true }).success).toBe(true);
    expect(signUpSchema.safeParse({ email: "ana@example.st", password: "segura123", displayName: "Ana Costa", district: "Lembá", acceptedTerms: false }).success).toBe(false);
  });

  it("requires chronological event dates", () => {
    const base = { title: "Seminário sobre abastecimento de água", summary: "Encontro público sobre respostas para a comunidade local.", description: "Descrição suficientemente longa para explicar objetivos, participantes e metodologia do encontro.", startsAt: "2026-08-01T10:00:00Z", endsAt: "2026-08-01T12:00:00Z", type: "hybrid", district: "Lembá", location: "Neves e online", capacity: 100, relatedProblemIds: [] };
    expect(eventSchema.safeParse(base).success).toBe(true);
    expect(eventSchema.safeParse({ ...base, endsAt: "2026-08-01T09:00:00Z" }).success).toBe(false);
  });

  it("validates organizations and impact projects", () => {
    expect(organizationSchema.safeParse({ name: "Rede Cidadã de São Tomé", acronym: "RCSTP", description: "Organização comunitária com trabalho permanente de participação e transparência local.", kind: "ngo", areas: ["Cidadania"], district: "Água Grande", address: "Avenida 12 de Julho, São Tomé", email: "geral@example.st", phone: "+239 222 00 00", website: "https://example.org" }).success).toBe(true);
    expect(organizationSchema.safeParse({ name: "A", acronym: "X", description: "curta", kind: "other", areas: [], district: "N/A", address: "x", email: "x", phone: "1" }).success).toBe(false);
    expect(projectSchema.safeParse({ title: "Água Segura em Lembá", summary: "Monitorização comunitária da rede local.", description: "Projeto comunitário para registar interrupções, reparar pontos críticos e comunicar resultados com transparência.", district: "Lembá", progress: 64, sdgs: [6, 11], relatedProblemIds: ["p1"] }).success).toBe(true);
    expect(projectSchema.safeParse({ title: "Curto", summary: "curto", description: "curta", district: "Lembá", progress: 101, sdgs: [18], relatedProblemIds: [] }).success).toBe(false);
  });

  it("validates editorial content", () => {
    const content = "Conteúdo científico claro e contextualizado. ".repeat(8);
    expect(articleSchema.safeParse({ title: "Dados locais para decisões públicas", excerpt: "Como informação comunitária pode orientar prioridades e respostas melhores.", content, category: "Ciência", tags: ["dados", "STP"], coverUrl: "https://example.org/capa.jpg" }).success).toBe(true);
    expect(articleSchema.safeParse({ title: "Curto", excerpt: "curto", content: "curto", category: "", tags: [], coverUrl: "invalida" }).success).toBe(false);
  });

  it("validates consultations and immutable responses", () => {
    const result = consultationSchema.safeParse({ title: "Prioridades para a mobilidade urbana", summary: "Consulta aberta para definir as primeiras intervenções de segurança e acesso.", district: "Nacional", closesAt: "2026-08-30", questions: [{ prompt: "Qual intervenção deve ser prioritária?", type: "single_choice", options: ["Passeios", "Iluminação"] }] });
    expect(result.success).toBe(true);
    expect(consultationSchema.safeParse({ title: "Curta", summary: "curta", district: "Nacional", closesAt: "x", questions: [] }).success).toBe(false);
    expect(consultationResponseSchema.safeParse({ consultationId: "c1", answers: { q1: "Passeios", q2: ["A", "B"] } }).success).toBe(true);
  });

  it("validates streaming and moderation payloads", () => {
    expect(chatMessageSchema.safeParse({ streamId: "room-1", body: "Pergunta para o painel" }).success).toBe(true);
    expect(chatMessageSchema.safeParse({ streamId: "", body: "" }).success).toBe(false);
    expect(liveKitTokenSchema.safeParse({ roomName: "room-1", displayName: "Ana Costa" }).success).toBe(true);
    expect(moderationDecisionSchema.safeParse({ itemId: "m1", decision: "approve", note: "Conteúdo válido" }).success).toBe(true);
    expect(moderationDecisionSchema.safeParse({ itemId: "", decision: "unknown" }).success).toBe(false);
  });

  it("validates surveys and responses", () => {
    expect(
      surveySchema.safeParse({
        title: "Prioridades para a mobilidade urbana",
        summary: "Inquérito aberto para recolher opiniões sobre transportes e segurança viária.",
        allowAnonymous: true,
        closesAt: "2026-08-30",
        questions: [
          {
            id: "q1",
            prompt: "Qual deve ser a prioridade?",
            type: "single_choice",
            options: ["Passeios", "Iluminação"],
            required: true
          }
        ]
      }).success
    ).toBe(true);
    expect(
      surveyResponseSchema.safeParse({
        answers: { q1: "Passeios", q2: ["A", "B"] },
        anonymousToken: "00000000-0000-4000-8000-000000000000"
      }).success
    ).toBe(true);
  });
});
