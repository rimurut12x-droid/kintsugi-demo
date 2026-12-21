import { describe, it } from "vitest";
import { shareOf } from "../src/split";

describe("kintsugi repro", () => {
  it("shareOf throws TypeError when all shares are zero", () => {
    // shareOf finds "ana" at index 0, but splitBill returns []
    // because all shares are 0. Accessing [0].amount on [] yields
    // TypeError: Cannot read properties of undefined (reading 'amount')
    shareOf("ana", 1000, [{ name: "ana", shares: 0 }]);
  });
});