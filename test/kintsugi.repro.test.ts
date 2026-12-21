import { describe, it } from "vitest";
import { shareOf } from "../src/split";

describe("repro", () => {
  // This reproduces the exact bug from the production error:
  // TypeError: Cannot read properties of undefined (reading 'amount')
  //   at shareOf (src/split.ts:18)
  //
  // The user had: form="split", total="120.00", people="ana:0, bo:2, cy:1", who="cy"
  // shareOf uses findIndex on the full people array, but splitBill filters out
  // people with 0 shares, so the index is out of bounds.
  it("reproduces the shareOf crash when a person with 0 shares is listed before the target person", () => {
    shareOf("cy", 12000, [
      { name: "ana", shares: 0 },
      { name: "bo", shares: 2 },
      { name: "cy", shares: 1 },
    ]);
  });
});
