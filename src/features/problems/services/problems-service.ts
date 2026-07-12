import { doc, runTransaction, serverTimestamp } from "firebase/firestore";

import { db } from "@/lib/firebase/client";
import { createFirestoreRepository } from "@/services/firestore-repository";
import type { CommunityProblem } from "@/types/domain";

export const problemsRepository = createFirestoreRepository<CommunityProblem>(db, "problems");

export async function supportProblem(problemId: string, userId: string): Promise<boolean> {
  const problemRef = doc(db, "problems", problemId);
  const supportRef = doc(db, "problems", problemId, "supports", userId);

  return runTransaction(db, async (transaction) => {
    const [problemSnapshot, supportSnapshot] = await Promise.all([
      transaction.get(problemRef),
      transaction.get(supportRef)
    ]);

    if (!problemSnapshot.exists()) {
      throw new Error("PROBLEM_NOT_FOUND");
    }

    const currentCount = Number(problemSnapshot.data().supportersCount ?? 0);
    if (supportSnapshot.exists()) {
      transaction.delete(supportRef);
      transaction.update(problemRef, {
        supportersCount: Math.max(0, currentCount - 1),
        updatedAt: serverTimestamp()
      });
      return false;
    }

    transaction.set(supportRef, { userId, createdAt: serverTimestamp() });
    transaction.update(problemRef, {
      supportersCount: currentCount + 1,
      updatedAt: serverTimestamp()
    });
    return true;
  });
}
