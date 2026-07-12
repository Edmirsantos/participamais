export const districts = [
  "Água Grande",
  "Cantagalo",
  "Caué",
  "Lembá",
  "Lobata",
  "Mé-Zóchi",
  "Príncipe"
] as const;

export type District = (typeof districts)[number];
export type UserRole = "citizen" | "organization" | "expert" | "admin";
export type ContentStatus = "draft" | "pending" | "published" | "archived";

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface UserProfile {
  id: string;
  displayName: string;
  email: string;
  role: UserRole;
  district: District;
  avatarUrl?: string;
  onboardingCompleted: boolean;
  createdAt: string;
}

export const problemCategories = [
  "Infraestrutura",
  "Saúde",
  "Educação",
  "Ambiente",
  "Água e saneamento",
  "Mobilidade",
  "Inclusão",
  "Outro"
] as const;

export type ProblemCategory = (typeof problemCategories)[number];
export type ProblemStatus = "open" | "in_debate" | "in_progress" | "resolved";

export interface CommunityProblem {
  id: string;
  title: string;
  description: string;
  category: ProblemCategory;
  district: District;
  locality: string;
  coordinates: Coordinates;
  imageUrls: string[];
  status: ProblemStatus;
  supportersCount: number;
  commentsCount: number;
  createdBy: string;
  authorName: string;
  createdAt: string;
  relatedEventIds: string[];
  relatedProjectIds: string[];
}

export type OrganizationKind = "ngo" | "association" | "public" | "academic";

export interface Organization {
  id: string;
  name: string;
  acronym: string;
  description: string;
  kind: OrganizationKind;
  areas: string[];
  district: District;
  address: string;
  coordinates: Coordinates;
  email: string;
  phone: string;
  website?: string;
  verified: boolean;
  logoUrl?: string;
}

export type EventType = "in_person" | "online" | "hybrid";
export type EventStatus = "upcoming" | "live" | "completed" | "cancelled";

export interface CivicEvent {
  id: string;
  title: string;
  summary: string;
  description: string;
  startsAt: string;
  endsAt: string;
  type: EventType;
  status: EventStatus;
  district: District;
  location: string;
  capacity: number;
  registrationsCount: number;
  organizationId: string;
  organizationName: string;
  relatedProblemIds: string[];
  streamRoomId?: string;
  recordingUrl?: string;
  coverUrl: string;
}

export interface LiveSession {
  id: string;
  title: string;
  speaker: string;
  organization: string;
  status: "live" | "scheduled" | "recorded";
  startsAt: string;
  durationMinutes?: number;
  viewersCount: number;
  roomName?: string;
  playbackUrl?: string;
  coverUrl: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  authorName: string;
  category: string;
  tags: string[];
  status: ContentStatus;
  publishedAt: string;
  readingMinutes: number;
  coverUrl: string;
}

export interface ImpactMetric {
  label: string;
  value: number;
  unit: string;
  target: number;
}

export interface ImpactProject {
  id: string;
  title: string;
  summary: string;
  description: string;
  organizationId: string;
  organizationName: string;
  district: District;
  progress: number;
  sdgs: number[];
  metrics: ImpactMetric[];
  relatedProblemIds: string[];
  coverUrl: string;
  updatedAt: string;
}

export interface ConsultationOption {
  id: string;
  label: string;
  votes: number;
}

export interface PublicConsultation {
  id: string;
  title: string;
  summary: string;
  organizationName: string;
  district: District | "Nacional";
  closesAt: string;
  status: "open" | "closed";
  participantsCount: number;
  questionsCount: number;
  options: ConsultationOption[];
}

export interface DashboardMetric {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down" | "neutral";
}

export type SurveyQuestionType = "single_choice" | "multiple_choice" | "text";
export type SurveyStatus = "draft" | "open" | "closed";

export interface SurveyQuestion {
  id: string;
  prompt: string;
  type: SurveyQuestionType;
  options: string[];
  required: boolean;
}

export interface Survey {
  id: string;
  title: string;
  summary: string;
  status: SurveyStatus;
  allowAnonymous: boolean;
  createdBy: string;
  closesAt: string;
  questions: SurveyQuestion[];
  responsesCount: number;
  createdAt?: string;
}

export interface SurveyResults {
  surveyId: string;
  totalResponses: number;
  questions: Array<{
    questionId: string;
    prompt: string;
    type: SurveyQuestionType;
    options?: Array<{ label: string; count: number; percentage: number }>;
    textResponses?: string[];
  }>;
}
