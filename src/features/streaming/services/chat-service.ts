import { addDoc, collection, serverTimestamp } from "firebase/firestore";

import { db } from "@/lib/firebase/client";

export async function sendChatMessage(input: {
  streamId: string;
  authorId: string;
  authorName: string;
  body: string;
}): Promise<void> {
  await addDoc(collection(db, "streams", input.streamId, "messages"), {
    authorId: input.authorId,
    authorName: input.authorName,
    body: input.body.trim(),
    createdAt: serverTimestamp()
  });
}
