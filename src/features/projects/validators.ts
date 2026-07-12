import { z } from "zod";

import { districts } from "@/types/domain";

export const projectSchema = z.object({
  title: z.string().trim().min(8).max(140),
  summary: z.string().trim().min(20).max(260),
  description: z.string().trim().min(50).max(5000),
  district: z.enum(districts),
  progress: z.coerce.number().int().min(0).max(100),
  sdgs: z.array(z.number().int().min(1).max(17)).min(1).max(8),
  relatedProblemIds: z.array(z.string()).max(30)
});
