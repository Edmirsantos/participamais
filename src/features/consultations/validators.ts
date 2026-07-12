import { z } from "zod";

import { districts } from "@/types/domain";

export const consultationSchema = z.object({
  title: z.string().trim().min(8).max(160),
  summary: z.string().trim().min(30).max(500),
  district: z.union([z.enum(districts), z.literal("Nacional")]),
  closesAt: z.coerce.date(),
  questions: z
    .array(
      z.object({
        prompt: z.string().trim().min(8).max(300),
        type: z.enum(["single_choice", "multiple_choice", "text"]),
        options: z.array(z.string().trim().min(1).max(120)).max(12).default([])
      })
    )
    .min(1)
    .max(30)
});

export const consultationResponseSchema = z.object({
  consultationId: z.string().min(1),
  answers: z.record(z.union([z.string().max(2000), z.array(z.string()).max(12)]))
});
