import { http, HttpResponse } from "msw";

export const handlers = [
  http.post("http://localhost/api/problems", async ({ request }) => {
    const body = (await request.json()) as { title?: string };
    if (!body.title) return HttpResponse.json({ error: "Dados inválidos." }, { status: 400 });
    return HttpResponse.json({ id: "relato-test", status: "pending_moderation" }, { status: 201 });
  })
];
