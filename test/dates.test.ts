import { describe, expect, it } from "vitest";
import { dueLabel, parseDue } from "../src/dates";

const wed = new Date("2026-12-09T10:00:00Z"); // a Wednesday

describe("parseDue", () => {
  it("reads today, tomorrow and in N days", () => {
    expect(dueLabel("today", wed)).toBe("2026-12-09");
    expect(dueLabel("tomorrow", wed)).toBe("2026-12-10");
    expect(dueLabel("in 3 days", wed)).toBe("2026-12-12");
  });
  it("reads next <weekday> as the coming one", () => {
    expect(dueLabel("next friday", wed)).toBe("2026-12-11");
    expect(dueLabel("next wednesday", wed)).toBe("2026-12-16");
  });
  it("refuses words it does not know", () => {
    expect(() => parseDue("next someday", wed)).toThrow("Unknown day");
    expect(() => parseDue("soon", wed)).toThrow("Cannot read");
  });
});
