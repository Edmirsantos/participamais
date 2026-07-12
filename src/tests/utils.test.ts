import { describe, expect, it } from "vitest";

import { cn } from "@/utils/cn";
import { clampPercentage, formatDate, formatDateTime, formatNumber, getInitials } from "@/utils/format";

describe("UI utilities", () => {
  it("merges Tailwind classes predictably", () => {
    expect(cn("px-2", false && "hidden", "px-4")).toContain("px-4");
    expect(cn("px-2", "px-4")).not.toContain("px-2");
  });

  it("formats names, dates and numbers for STP", () => {
    expect(getInitials("Ana da Costa")).toBe("AD");
    expect(getInitials("  João  ")).toBe("J");
    expect(formatDate("2026-07-12T10:00:00.000Z")).toMatch(/12/);
    expect(formatDateTime("2026-07-12T10:00:00.000Z")).toMatch(/10:00/);
    expect(formatNumber(5942).replace(/\D/g, "")).toBe("5942");
  });

  it("clamps progress values", () => {
    expect(clampPercentage(-2)).toBe(0);
    expect(clampPercentage(47.8)).toBe(48);
    expect(clampPercentage(120)).toBe(100);
  });
});
