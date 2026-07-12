import { z } from "zod";

export const chatMessageSchema = z.object({
  streamId: z.string().min(1),
  body: z.string().trim().min(1, "Escreva uma mensagem.").max(500)
});

export const liveKitTokenSchema = z.object({
  roomName: z.string().trim().min(2).max(128),
  displayName: z.string().trim().min(2).max(80)
});
