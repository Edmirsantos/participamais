import { z } from "zod";

export const articleSchema = z.object({
  title: z.string().trim().min(8).max(160),
  excerpt: z.string().trim().min(30).max(300),
  content: z.string().trim().min(200).max(100000),
  category: z.string().trim().min(2).max(60),
  tags: z.array(z.string().trim().min(2).max(32)).max(8),
  coverUrl: z.string().url()
});

export type ArticleInput = z.infer<typeof articleSchema>;
