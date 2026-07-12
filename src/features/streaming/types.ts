export type { LiveSession } from "@/types/domain";

export interface ChatMessage {
  id: string;
  authorId: string;
  authorName: string;
  body: string;
  createdAt: string;
}
