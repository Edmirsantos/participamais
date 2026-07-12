import { collection, getCountFromServer } from "firebase/firestore";

import { db } from "@/lib/firebase/client";

export async function getPlatformCounts() {
  const names = ["users", "problems", "organizations", "events", "articles"] as const;
  const snapshots = await Promise.all(
    names.map((name) => getCountFromServer(collection(db, name)))
  );

  return Object.fromEntries(names.map((name, index) => [name, snapshots[index]?.data().count ?? 0]));
}
