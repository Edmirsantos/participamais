import { z } from "zod";

export const surveyQuestionSchema = z.object({
  id: z.string().min(1),
  prompt: z.string().trim().min(8).max(300),
  type: z.enum(["single_choice", "multiple_choice", "text"]),
  options: z.array(z.string().trim().min(1).max(120)).max(12).default([]),
  required: z.boolean().default(true)
});

export const surveySchema = z.object({
  title: z.string().trim().min(8).max(160),
  summary: z.string().trim().min(30).max(500),
  allowAnonymous: z.boolean().default(true),
  closesAt: z.coerce.date(),
  questions: z.array(surveyQuestionSchema).min(1).max(20)
});

export const surveyStatusSchema = z.object({
  status: z.enum(["draft", "open", "closed"])
});

export const surveyResponseSchema = z.object({
  answers: z.record(z.union([z.string().max(2000), z.array(z.string()).max(12)])),
  anonymousToken: z.string().uuid().optional()
});
