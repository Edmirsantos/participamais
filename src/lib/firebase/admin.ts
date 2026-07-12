import { applicationDefault, cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import { getStorage } from "firebase-admin/storage";

const projectId = process.env.FIREBASE_PROJECT_ID ?? "demo-participa";
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;

const credential =
  privateKey && clientEmail
    ? cert({ projectId, clientEmail, privateKey })
    : applicationDefault();

const adminApp =
  getApps().length > 0
    ? getApps()[0]
    : initializeApp({ credential, projectId, storageBucket: `${projectId}.appspot.com` });

if (!adminApp) {
  throw new Error("Não foi possível inicializar o Firebase Admin.");
}

export const adminAuth = getAuth(adminApp);
export const adminDb = getFirestore(adminApp);
export const adminStorage = getStorage(adminApp);
