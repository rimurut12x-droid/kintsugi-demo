import { describe, it, expect } from "vitest";
import { receiptLine } from "../src/currency";

describe("repro: Bad amount format", () => {
  it("should throw Bad amount format for -5.00 input", () => {
    // This reproduces the exact error from the production stack trace.
    // The user submitted: {"form":"receipt","label":"Refund","amount":"-5.00"}
    // In page.ts: cents("-5.00") = -500, then receiptLine("Refund", -500)
    // formatAmount(-500) returns "-$-5.00" which fails the SHAPE regex.
    receiptLine("Refund", -500);
  });
});
