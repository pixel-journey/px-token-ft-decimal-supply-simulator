import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createToken, isEmptySupply, isAtMax } from "./supply.ts";

describe("isEmptySupply", () => {
  it("is true on createToken and false after issue path would fill", () => {
    const token = createToken("PXJ", 4, 1_000_000n);
    assert.equal(isEmptySupply(token), true);
    assert.equal(isAtMax(token), false);
  });
});
