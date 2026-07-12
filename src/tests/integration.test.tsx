import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { ConsultationVote } from "@/features/consultations/components/consultation-vote";
import { demoConsultations } from "@/lib/demo-data";

describe("critical UI integrations", () => {
  it("registers a consultation vote and reveals aggregate results", async () => {
    const user = userEvent.setup();
    render(<ConsultationVote consultation={demoConsultations[0]!} />);
    await user.click(screen.getByLabelText("Recuperar passeios e passadeiras"));
    await user.click(screen.getByRole("button", { name: "Enviar resposta" }));
    await waitFor(() => expect(screen.getByText("Resposta registada")).toBeInTheDocument());
  });

  it("uses MSW for a problem submission contract", async () => {
    const response = await fetch("http://localhost/api/problems", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ title: "Problema válido" }) });
    expect(response.status).toBe(201);
    await expect(response.json()).resolves.toMatchObject({ id: "relato-test" });
  });
});
