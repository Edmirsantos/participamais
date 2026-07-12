import { z } from "zod";

import { districts, problemCategories } from "@/types/domain";

export const problemSchema = z.object({
  title: z
    .string()
    .trim()
    .min(8, "Escreva um título com pelo menos 8 caracteres.")
    .max(110, "O título deve ter no máximo 110 caracteres."),
  description: z
    .string()
    .trim()
    .min(30, "Explique o problema em pelo menos 30 caracteres.")
    .max(2500, "A descrição deve ter no máximo 2500 caracteres."),
  category: z.enum(problemCategories, { required_error: "Selecione uma categoria." }),
  district: z.enum(districts, { required_error: "Selecione um distrito." }),
  locality: z.string().trim().min(2, "Indique a localidade.").max(120),
  coordinates: z.object({
    latitude: z.number().min(-0.1).max(2),
    longitude: z.number().min(6).max(8)
  }),
  imageUrls: z.array(z.string().url()).max(4, "Pode adicionar no máximo 4 imagens.").default([])
});

export type ProblemInput = z.infer<typeof problemSchema>;
