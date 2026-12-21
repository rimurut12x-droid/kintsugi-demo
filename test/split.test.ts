import { describe, expect, it } from "vitest";
import { shareOf, splitBill } from "../src/split";

describe("splitBill", () => {
  it("splits by shares and hands leftover cents to the first people", () => {
    expect(splitBill(1000, [{ name: "ana", shares: 1 }, { name: "bo", shares: 2 }])).toEqual([
      { name: "ana", amount: 334 },
      { name: "bo", amount: 666 },
    ]);
  });
  it("returns nothing when nobody has shares", () => {
    expect(splitBill(1000, [{ name: "ana", shares: 0 }])).toEqual([]);
  });
});

describe("shareOf", () => {
  it("gives one person's part", () => {
    expect(shareOf("bo", 900, [{ name: "ana", shares: 1 }, { name: "bo", shares: 2 }])).toBe(600);
  });
  it("throws for someone not on the bill", () => {
    expect(() => shareOf("cy", 900, [{ name: "ana", shares: 1 }])).toThrow("No one called cy");
  });
});
