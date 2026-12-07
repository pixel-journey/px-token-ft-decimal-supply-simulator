import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  createToken,
  isAtMax,
  isEmptySupply,
  isPartialSupply,
  issue,
} from "./supply.ts";

describe("isPartialSupply", () => {
  it("is true after a partial issue and false at empty or max", () => {
    let state = createToken("PXJ", 4, 1000n);
    assert.equal(isEmptySupply(state), true);
    assert.equal(isPartialSupply(state), false);
    state = issue(state, 400n);
    assert.equal(isPartialSupply(state), true);
    state = issue(state, 600n);
    assert.equal(isAtMax(state), true);
    assert.equal(isPartialSupply(state), false);
  });
});
