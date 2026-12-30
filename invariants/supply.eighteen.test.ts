import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { canRepresentWhole, circulationBps, createToken, issue, wholeToAmount } from "./supply.ts";

describe("four whole units fit at precision 18 and five do not", () => {
  it("stops at 4000000000000000000", () => {
    assert.equal(wholeToAmount(4n, 18), 4_000_000_000_000_000_000n);
    assert.equal(canRepresentWhole(4n, 18), true);
    assert.equal(canRepresentWhole(5n, 18), false);
    assert.throws(() => wholeToAmount(5n, 18), /MAX_AMOUNT/);
  });

  it("floors 1 of 3 supply to 3333 bps", () => {
    const one = issue(createToken("WAX", 0, 3n), 1n);
    const two = issue(createToken("WAX", 0, 3n), 2n);
    assert.equal(circulationBps(one), 3333n);
    assert.equal(circulationBps(two), 6666n);
    assert.equal(3333n + 6666n, 9999n);
  });
});
