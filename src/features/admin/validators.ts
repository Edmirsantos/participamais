import { z } from "zod";

export const moderationDecisionSchema = z.object({
  itemId: z.string().min(1),
  decision: z.enum(["approve", "hide", "remove"]),
  note: z.string().trim().max(1000).optional()
});
