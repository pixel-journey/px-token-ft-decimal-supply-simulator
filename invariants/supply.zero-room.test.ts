import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  canIssue,
  createToken,
  isAtMax,
  isZeroRoom,
  issue,
  roomToMax,
} from "./supply.ts";

describe("isZeroRoom", () => {
  it("is false until supply hits maxSupply", () => {
    let state = createToken("PXJ", 4, 100n);
    assert.equal(isZeroRoom(state), false);
    assert.equal(roomToMax(state), 100n);
    state = issue(state, 100n);
    assert.equal(isAtMax(state), true);
    assert.equal(isZeroRoom(state), true);
    assert.equal(roomToMax(state), 0n);
    assert.equal(canIssue(state, 1n), false);
  });
});
