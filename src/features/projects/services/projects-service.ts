import { db } from "@/lib/firebase/client";
import { createFirestoreRepository } from "@/services/firestore-repository";
import type { ImpactProject } from "@/types/domain";

export const projectsRepository = createFirestoreRepository<ImpactProject>(db, "projects");
