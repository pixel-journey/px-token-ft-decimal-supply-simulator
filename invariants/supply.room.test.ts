import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { canIssue, createToken, issue, roomToMax } from "./supply.ts";

describe("roomToMax / canIssue", () => {
  it("after issuing 40 of 100, room is 60 and canIssue 60", () => {
    let s = createToken("PXJ", 8, 100n);
    s = issue(s, 40n);
    assert.equal(roomToMax(s), 60n);
    assert.equal(canIssue(s, 60n), true);
    assert.equal(canIssue(s, 61n), false);
  });
});
