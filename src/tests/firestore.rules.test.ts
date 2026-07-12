import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { assertFails, assertSucceeds, initializeTestEnvironment, type RulesTestEnvironment } from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { afterAll, beforeAll, describe, it } from "vitest";

const emulator = process.env.FIRESTORE_EMULATOR_HOST;
const describeWithEmulator = emulator ? describe : describe.skip;

describeWithEmulator("Firestore security rules", () => {
  let environment: RulesTestEnvironment;
  beforeAll(async () => {
    const [host = "127.0.0.1", port = "8080"] = emulator!.split(":");
    environment = await initializeTestEnvironment({ projectId: "demo-participa-rules", firestore: { host, port: Number(port), rules: readFileSync(resolve(process.cwd(), "firestore.rules"), "utf8") } });
    await environment.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), "users", "citizen-1"), { role: "citizen", displayName: "Ana" });
      await setDoc(doc(context.firestore(), "users", "admin-1"), { role: "admin", displayName: "Admin" });
      await setDoc(doc(context.firestore(), "surveys", "open-survey"), {
        title: "Inquérito aberto",
        summary: "Resumo suficientemente longo para validar o inquérito público.",
        status: "open",
        allowAnonymous: true,
        createdBy: "admin-1",
        closesAt: "2026-12-31T23:59:00.000Z",
        questions: [],
        responsesCount: 0
      });
    });
  });
  afterAll(async () => environment?.cleanup());

  it("allows public problem reads but blocks anonymous writes", async () => {
    const anonymous = environment.unauthenticatedContext().firestore();
    await assertSucceeds(getDoc(doc(anonymous, "problems", "public-problem")));
    await assertFails(setDoc(doc(anonymous, "problems", "new"), { title: "Sem autenticação", status: "open" }));
  });

  it("allows a citizen to create an owned open problem", async () => {
    const citizen = environment.authenticatedContext("citizen-1").firestore();
    await assertSucceeds(setDoc(doc(citizen, "problems", "owned"), { title: "Problema comunitário", createdBy: "citizen-1", status: "open" }));
  });

  it("prevents citizens from assigning an admin role", async () => {
    const citizen = environment.authenticatedContext("citizen-2").firestore();
    await assertFails(setDoc(doc(citizen, "users", "citizen-2"), { displayName: "Utilizador", role: "admin" }));
  });

  it("allows admins to create draft surveys and blocks anonymous writes", async () => {
    const admin = environment.authenticatedContext("admin-1").firestore();
    const anonymous = environment.unauthenticatedContext().firestore();
    await assertSucceeds(getDoc(doc(anonymous, "surveys", "open-survey")));
    await assertSucceeds(
      setDoc(doc(admin, "surveys", "draft-survey"), {
        title: "Novo inquérito",
        summary: "Resumo suficientemente longo para validar o inquérito público.",
        status: "draft",
        allowAnonymous: true,
        createdBy: "admin-1",
        closesAt: "2026-12-31T23:59:00.000Z",
        questions: [],
        responsesCount: 0
      })
    );
    await assertFails(
      setDoc(doc(anonymous, "surveys", "open-survey", "responses", "anon-1"), {
        answers: { q1: "Sim" }
      })
    );
  });
});
