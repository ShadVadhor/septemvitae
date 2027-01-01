import { describe, expect, it } from "vitest";
import { sampleRequestInput } from "./routers";

const base = {
  fullName: "Ana Grower",
  email: "ana@example.com",
  country: "Indonesia",
  crop: "oil palm",
};

describe("sampleRequestInput", () => {
  it("accepts a minimal valid request and fills defaults", () => {
    const parsed = sampleRequestInput.parse(base);
    expect(parsed.variant).toBe("BM7");
    expect(parsed.organization).toBe("");
    expect(parsed.message).toBe("");
  });

  it("trims whitespace from text fields", () => {
    const parsed = sampleRequestInput.parse({ ...base, fullName: "  Ana Grower  " });
    expect(parsed.fullName).toBe("Ana Grower");
  });

  it("rejects an invalid email", () => {
    expect(sampleRequestInput.safeParse({ ...base, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects a missing crop or country", () => {
    expect(sampleRequestInput.safeParse({ ...base, crop: "" }).success).toBe(false);
    expect(sampleRequestInput.safeParse({ ...base, country: "" }).success).toBe(false);
  });

  it("rejects an unknown product variant", () => {
    expect(sampleRequestInput.safeParse({ ...base, variant: "BM9" }).success).toBe(false);
  });
});
