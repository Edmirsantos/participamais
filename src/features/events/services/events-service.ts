import { doc, serverTimestamp, setDoc } from "firebase/firestore";

import { db } from "@/lib/firebase/client";
import { createFirestoreRepository } from "@/services/firestore-repository";
import type { CivicEvent } from "@/types/domain";

export const eventsRepository = createFirestoreRepository<CivicEvent>(db, "events");

export async function registerForEvent(eventId: string, userId: string): Promise<void> {
  await setDoc(doc(db, "events", eventId, "registrations", userId), {
    userId,
    attended: false,
    registeredAt: serverTimestamp()
  });
}
