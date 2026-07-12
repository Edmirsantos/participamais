import { db } from "@/lib/firebase/client";
import { createFirestoreRepository } from "@/services/firestore-repository";
import type { Article } from "@/types/domain";

export const articlesRepository = createFirestoreRepository<Article>(db, "articles");
