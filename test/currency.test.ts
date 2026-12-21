import { describe, expect, it } from "vitest";
import { formatAmount, receiptLine } from "../src/currency";

describe("formatAmount", () => {
  it("groups thousands and keeps two decimals", () => {
    expect(formatAmount(123456)).toBe("$1,234.56");
    expect(formatAmount(5)).toBe("$0.05");
  });
});

describe("receiptLine", () => {
  it("labels a formatted amount", () => {
    expect(receiptLine("Dinner", 4250)).toBe("Dinner: $42.50");
  });
});
