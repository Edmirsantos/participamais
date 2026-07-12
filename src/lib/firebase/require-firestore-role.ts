import type { DecodedIdToken } from "firebase-admin/auth";
import type { NextRequest } from "next/server";

import { verifyRequestToken } from "@/lib/firebase/auth-guard";
import { adminDb } from "@/lib/firebase/admin";
import type { UserRole } from "@/types/domain";

export async function requireFirestoreRole(
  request: NextRequest,
  roles: UserRole[]
): Promise<{ token: DecodedIdToken; role: UserRole }> {
  const token = await verifyRequestToken(request);
  const profile = (await adminDb.doc(`users/${token.uid}`).get()).data();

  if (!profile || typeof profile.role !== "string" || !roles.includes(profile.role as UserRole)) {
    throw new Error("FORBIDDEN");
  }

  return { token, role: profile.role as UserRole };
}

export async function getOptionalFirestoreUser(
  request: NextRequest
): Promise<{ uid: string; role: UserRole } | null> {
  try {
    const token = await verifyRequestToken(request);
    const profile = (await adminDb.doc(`users/${token.uid}`).get()).data();
    if (!profile || typeof profile.role !== "string") return { uid: token.uid, role: "citizen" };
    return { uid: token.uid, role: profile.role as UserRole };
  } catch {
    return null;
  }
}
