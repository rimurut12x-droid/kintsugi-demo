import { describe, it } from "vitest";
import { receiptLine } from "../src/currency";

// Repro for: Error: Bad amount format
// User inputs: { amount: "-5.00", form: "receipt", label: "Refund" }
// formatAmount(-500) produces "-$-5.00" instead of "-$5.00",
// so the SHAPE regex rejects it.
describe("repro", () => {
  it("receiptLine with negative amount", () => {
    receiptLine("Refund", -500);
  });
});
