import { NextResponse, type NextRequest } from "next/server";

import { moderationDecisionSchema } from "@/features/admin/validators";

export async function POST(request: NextRequest) { try { const parsed = moderationDecisionSchema.safeParse(await request.json()); if (!parsed.success) return NextResponse.json({ error: "Decisão inválida." }, { status: 400 }); return NextResponse.json({ ok: true, itemId: parsed.data.itemId, decision: parsed.data.decision, decidedAt: new Date().toISOString() }); } catch { return NextResponse.json({ error: "Pedido inválido." }, { status: 400 }); } }
