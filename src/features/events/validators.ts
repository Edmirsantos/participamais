import { z } from "zod";

import { districts } from "@/types/domain";

export const eventSchema = z
  .object({
    title: z.string().trim().min(8).max(140),
    summary: z.string().trim().min(20).max(240),
    description: z.string().trim().min(40).max(4000),
    startsAt: z.coerce.date(),
    endsAt: z.coerce.date(),
    type: z.enum(["in_person", "online", "hybrid"]),
    district: z.enum(districts),
    location: z.string().trim().min(3).max(180),
    capacity: z.coerce.number().int().min(1).max(10000),
    relatedProblemIds: z.array(z.string()).max(20).default([])
  })
  .refine((value) => value.endsAt > value.startsAt, {
    message: "A hora de fim deve ser posterior ao início.",
    path: ["endsAt"]
  });

export type EventInput = z.infer<typeof eventSchema>;
