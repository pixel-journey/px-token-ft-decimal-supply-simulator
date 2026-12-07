import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { canIssue, canRetire, createToken, issue, isEmptySupply } from "./supply.ts";

describe("canRetire", () => {
  it("is false on a fresh token and true after issue", () => {
    const fresh = createToken("PXJ", 4, 1_000n);
    assert.equal(isEmptySupply(fresh), true);
    assert.equal(canRetire(fresh, 1n), false);
    assert.equal(canIssue(fresh, 40n), true);
    const next = issue(fresh, 40n);
    assert.equal(canRetire(next, 40n), true);
    assert.equal(canRetire(next, 41n), false);
  });
});
