import { NextResponse, type NextRequest } from "next/server";

import { liveKitTokenSchema } from "@/features/streaming/validators";
import { createLiveKitToken } from "@/lib/livekit/server";

export async function POST(request: NextRequest) {
  try {
    const parsed = liveKitTokenSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
    const token = await createLiveKitToken({ identity: `guest-${crypto.randomUUID()}`, name: parsed.data.displayName, roomName: parsed.data.roomName });
    return NextResponse.json({ token, serverUrl: process.env.NEXT_PUBLIC_LIVEKIT_URL });
  } catch (error) {
    const status = error instanceof Error && error.message === "LIVEKIT_NOT_CONFIGURED" ? 503 : 500;
    return NextResponse.json({ error: status === 503 ? "Transmissão não configurada." : "Não foi possível criar acesso." }, { status });
  }
}
