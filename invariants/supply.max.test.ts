import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createToken, isAtMax, issue, roomToMax } from "./supply.ts";

describe("isAtMax", () => {
  it("is false until supply equals maxSupply", () => {
    let state = createToken("PXJ", 4, 100n);
    assert.equal(isAtMax(state), false);
    assert.equal(roomToMax(state), 100n);
    state = issue(state, 100n);
    assert.equal(isAtMax(state), true);
    assert.equal(roomToMax(state), 0n);
  });
});
