import { db } from "@/lib/firebase/client";
import { createFirestoreRepository } from "@/services/firestore-repository";
import type { Organization } from "@/types/domain";

export const organizationsRepository = createFirestoreRepository<Organization>(
  db,
  "organizations"
);
