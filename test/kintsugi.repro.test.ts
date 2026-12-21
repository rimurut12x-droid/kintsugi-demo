import { describe, it, expect } from "vitest";
import { dueLabel } from "../src/dates";

// The user submitted: {"form":"due","from":"2026-12-28","text":"next friday"}
// December 28, 2026 is a Monday. "next friday" from Monday is 4 days ahead,
// which produces "2026-12-32" – an invalid date that triggers
// RangeError: Invalid time value in toISOString().
describe("repro", () => {
  it("dueLabel with 'next friday' from 2026-12-28", () => {
    const from = new Date("2026-12-28T12:00:00Z");
    dueLabel("next friday", from);
  });
});