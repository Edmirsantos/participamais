import { doc, serverTimestamp, setDoc } from "firebase/firestore";

import { db } from "@/lib/firebase/client";
import { createFirestoreRepository } from "@/services/firestore-repository";
import type { PublicConsultation } from "@/types/domain";

export const consultationsRepository = createFirestoreRepository<PublicConsultation>(
  db,
  "consultations"
);

export async function submitConsultationResponse(input: {
  consultationId: string;
  userId: string;
  answers: Record<string, string | string[]>;
}): Promise<void> {
  await setDoc(
    doc(db, "consultations", input.consultationId, "responses", input.userId),
    { userId: input.userId, answers: input.answers, submittedAt: serverTimestamp() },
    { merge: false }
  );
}
