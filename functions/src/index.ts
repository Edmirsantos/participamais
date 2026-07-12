import { getApps, initializeApp } from "firebase-admin/app";
import { FieldValue, getFirestore } from "firebase-admin/firestore";
import { onDocumentCreated, onDocumentUpdated } from "firebase-functions/v2/firestore";
import { logger } from "firebase-functions";

if (getApps().length === 0) initializeApp();
const db = getFirestore();

export const notifyProblemUpdate = onDocumentUpdated("problems/{problemId}", async (event) => {
  const before = event.data?.before.data(); const after = event.data?.after.data();
  if (!before || !after || before.status === after.status) return;
  await db.collection("mail").add({
    toUids: [after.createdBy],
    message: {
      subject: `Atualização no seu relato: ${after.title}`,
      text: `O estado do relato mudou de ${before.status} para ${after.status}.`
    },
    metadata: { entityType: "problem", entityId: event.params.problemId },
    createdAt: FieldValue.serverTimestamp()
  });
});

export const queueCertificate = onDocumentUpdated("events/{eventId}/registrations/{userId}", async (event) => {
  const before = event.data?.before.data(); const after = event.data?.after.data();
  if (!after || before?.attended === true || after.attended !== true) return;
  await event.data?.after.ref.set({ certificateStatus: "queued", certificateQueuedAt: FieldValue.serverTimestamp() }, { merge: true });
});

export const queueRecordingTranscode = onDocumentCreated("recordings/{recordingId}", async (event) => {
  const recording = event.data?.data(); if (!recording) return;
  await event.data?.ref.set({ status: "queued", pipeline: "cloud-run-ffmpeg-hls", queuedAt: FieldValue.serverTimestamp() }, { merge: true });
  logger.info("Recording queued for Cloud Run transcoding", { recordingId: event.params.recordingId });
});

export const initializeConsultationCounter = onDocumentCreated("consultations/{consultationId}", async (event) => {
  await event.data?.ref.set({ participantsCount: 0, createdAt: FieldValue.serverTimestamp() }, { merge: true });
});
