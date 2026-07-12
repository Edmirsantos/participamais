import { expect, test } from "@playwright/test";

test("citizen discovers and submits a community problem", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Problemas que a comunidade/ })).toBeVisible();
  await page.getByRole("link", { name: "Reportar um problema" }).first().click();
  await page.getByLabel("Título do problema").fill("Iluminação avariada junto à escola");
  await page.getByLabel("Categoria").selectOption("Infraestrutura");
  await page.getByLabel("Distrito").selectOption("Lembá");
  await page.getByLabel("Descrição").fill("A iluminação está avariada há várias semanas e dificulta a passagem segura de estudantes ao final do dia.");
  await page.getByLabel("Localidade ou referência").fill("Neves, junto à escola");
  await page.getByRole("button", { name: "Enviar relato" }).click();
  await expect(page.getByRole("heading", { name: "Relato recebido" })).toBeVisible();
});

test("organization creates an event linked to civic work", async ({ page }) => {
  await page.goto("/dashboard/eventos");
  await page.getByRole("button", { name: "Criar evento" }).click();
  await page.getByLabel("Título").fill("Encontro comunitário sobre água");
  await page.getByLabel("Data e hora de início").fill("2026-08-20T09:00");
  await page.getByLabel("Data e hora de fim").fill("2026-08-20T12:00");
  await page.getByLabel("Local ou ligação").fill("Centro Comunitário de Neves");
  await page.getByLabel("Descrição").fill("Encontro aberto para apresentar dados, ouvir moradores e definir ações sobre o abastecimento de água.");
  await page.getByRole("button", { name: "Guardar evento" }).click();
  await expect(page.getByText("Evento guardado e enviado para publicação.")).toBeVisible();
});

test("viewer opens a live session and writes in chat", async ({ page }) => {
  await page.goto("/streaming/clima-comunidades");
  await expect(page.getByRole("heading", { name: "Clima e comunidades costeiras" })).toBeVisible();
  await page.getByLabel("Mensagem para o chat").fill("Como podem as escolas participar?");
  await page.getByRole("button", { name: "Enviar mensagem" }).click();
  await expect(page.getByText("Como podem as escolas participar?")).toBeVisible();
});

test("community map and filters work on mobile", async ({ page }) => {
  await page.goto("/problemas");
  await page.getByLabel("Filtrar por distrito").selectOption("Lembá");
  await expect(page.getByText("1 problema encontrado")).toBeVisible();
  await page.getByRole("button", { name: /Mapa/ }).click();
  await expect(page.getByLabel("Mapa de problemas e organizações")).toBeVisible();
});
