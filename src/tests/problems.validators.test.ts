import { describe, expect, it } from "vitest";

import { problemSchema } from "@/features/problems/validators";

const validProblem = {
  title: "Falta de iluminação na rua principal",
  description: "A iluminação não funciona há três semanas e afeta a circulação de moradores à noite.",
  category: "Infraestrutura",
  district: "Lembá",
  locality: "Neves",
  coordinates: { latitude: 0.35, longitude: 6.55 },
  imageUrls: []
};

describe("problemSchema", () => {
  it("accepts a complete community report", () => {
    expect(problemSchema.safeParse(validProblem).success).toBe(true);
  });

  it("rejects short or geographically invalid reports", () => {
    const result = problemSchema.safeParse({ ...validProblem, title: "Luz", description: "Pouco detalhe", coordinates: { latitude: 10, longitude: 20 } });
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error.issues.map((issue) => issue.path.join("."))).toEqual(expect.arrayContaining(["title", "description", "coordinates.latitude", "coordinates.longitude"]));
  });

  it("limits reports to four images", () => {
    const imageUrls = Array.from({ length: 5 }, (_, index) => `https://example.org/${index}.jpg`);
    expect(problemSchema.safeParse({ ...validProblem, imageUrls }).success).toBe(false);
  });
});
