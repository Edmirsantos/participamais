export interface ModerationItem {
  id: string;
  entityType: "problem" | "comment" | "article" | "organization";
  title: string;
  reason: string;
  reportedAt: string;
  priority: "low" | "medium" | "high";
}
