import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile
} from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";

import { auth, db } from "@/lib/firebase/client";
import type { District } from "@/types/domain";

export async function registerCitizen(input: {
  displayName: string;
  email: string;
  password: string;
  district: District;
}): Promise<void> {
  const credential = await createUserWithEmailAndPassword(auth, input.email, input.password);
  await updateProfile(credential.user, { displayName: input.displayName });
  await setDoc(doc(db, "users", credential.user.uid), {
    displayName: input.displayName,
    email: input.email,
    role: "citizen",
    district: input.district,
    onboardingCompleted: true,
    createdAt: serverTimestamp()
  });
}

export async function loginWithEmail(email: string, password: string): Promise<void> {
  await signInWithEmailAndPassword(auth, email, password);
}

export async function loginWithGoogle(): Promise<void> {
  const credential = await signInWithPopup(auth, new GoogleAuthProvider());
  await setDoc(
    doc(db, "users", credential.user.uid),
    {
      displayName: credential.user.displayName ?? "Cidadão",
      email: credential.user.email,
      role: "citizen",
      onboardingCompleted: false,
      createdAt: serverTimestamp()
    },
    { merge: true }
  );
}

export async function logout(): Promise<void> {
  await signOut(auth);
}
