import type { DecodedIdToken } from "firebase-admin/auth";
import type { NextRequest } from "next/server";

import { adminAuth } from "@/lib/firebase/admin";

export async function verifyRequestToken(request: NextRequest): Promise<DecodedIdToken> {
  const authorization = request.headers.get("authorization");
  const token = authorization?.startsWith("Bearer ")
    ? authorization.slice("Bearer ".length)
    : null;

  if (!token) {
    throw new Error("UNAUTHENTICATED");
  }

  return adminAuth.verifyIdToken(token, true);
}

export function requireRole(
  token: DecodedIdToken,
  roles: Array<"citizen" | "organization" | "expert" | "admin">
): void {
  const role = token.role;
  if (typeof role !== "string" || !roles.includes(role as (typeof roles)[number])) {
    throw new Error("FORBIDDEN");
  }
}
