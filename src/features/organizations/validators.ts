import { z } from "zod";

import { districts } from "@/types/domain";

export const organizationSchema = z.object({
  name: z.string().trim().min(3).max(120),
  acronym: z.string().trim().min(2).max(16),
  description: z.string().trim().min(40).max(1500),
  kind: z.enum(["ngo", "association", "public", "academic"]),
  areas: z.array(z.string().trim().min(2)).min(1).max(8),
  district: z.enum(districts),
  address: z.string().trim().min(5).max(180),
  email: z.string().email(),
  phone: z.string().trim().min(7).max(24),
  website: z.union([z.string().url(), z.literal("")]).optional()
});

export type OrganizationInput = z.infer<typeof organizationSchema>;
