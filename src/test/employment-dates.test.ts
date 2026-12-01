import { describe, expect, it } from "vitest";
import { experience } from "@/routes/index";

describe("Confirmed employment dates", () => {
  it("ends Software Engineer (Data & Integration) in July 2025", () => {
    const role = experience.find((entry) => entry.role === "Software Engineer (Data & Integration)");
    expect(role?.period).toBe("Dec 2021 — Jul 2025");
  });
});