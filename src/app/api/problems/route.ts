import { NextResponse, type NextRequest } from "next/server";

import { problemSchema } from "@/features/problems/validators";

export async function POST(request: NextRequest) {
  try {
    const payload: unknown = await request.json();
    const parsed = problemSchema.safeParse(payload);
    if (!parsed.success) {
      return NextResponse.json({ error: "Dados inválidos.", issues: parsed.error.flatten() }, { status: 400 });
    }

    const id = `relato-${Date.now().toString(36)}`;
    return NextResponse.json({ id, status: "pending_moderation" }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
  }
}
