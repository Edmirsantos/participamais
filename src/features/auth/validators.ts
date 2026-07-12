import { z } from "zod";

import { districts } from "@/types/domain";

export const signInSchema = z.object({
  email: z.string().trim().email("Introduza um email válido."),
  password: z.string().min(8, "A palavra-passe deve ter pelo menos 8 caracteres.")
});

export const signUpSchema = signInSchema.extend({
  displayName: z.string().trim().min(2, "Indique o seu nome.").max(100),
  district: z.enum(districts),
  acceptedTerms: z.literal(true, {
    errorMap: () => ({ message: "Aceite os termos para continuar." })
  })
});
