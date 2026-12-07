import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  circulationBps,
  createToken,
  isAtMax,
  isEmptySupply,
  isPartialSupply,
  issue,
} from "./supply.ts";

describe("circulationBps", () => {
  it("tracks 0, 5000, and 10000", () => {
    let state = createToken("PXJ", 4, 1000n);
    assert.equal(isEmptySupply(state), true);
    assert.equal(circulationBps(state), 0n);
    state = issue(state, 500n);
    assert.equal(isPartialSupply(state), true);
    assert.equal(circulationBps(state), 5000n);
    state = issue(state, 500n);
    assert.equal(isAtMax(state), true);
    assert.equal(circulationBps(state), 10_000n);
  });
});
