import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  actionsDoNotTrackSupply,
  buildCreateAction,
  buildIssueAction,
  buildRetireAction,
  formatQuantity,
} from "./tokenActions.ts";
import { MAX_AMOUNT } from "./supply.ts";

describe("tokenActions", () => {
  it("formats precision 8 and builds create/issue/retire", () => {
    assert.equal(formatQuantity(1_0000_0000n, 8, "PXJ"), "1.00000000 PXJ");

    const c = buildCreateAction({
      issuer: "token.pxj",
      maximumSupply: 1_000_000_0000_0000n,
      precision: 8,
      symbol: "PXJ",
      contract: "token.pxj",
    });
    assert.equal(c.ok, true);
    if (c.ok) {
      assert.equal(c.actions[0].name, "create");
      assert.equal(c.executed, false);
    }

    const i = buildIssueAction({
      issuer: "token.pxj",
      to: "alice",
      quantity: 100_0000_0000n,
      precision: 8,
      symbol: "PXJ",
      contract: "token.pxj",
    });
    assert.equal(i.ok, true);
    if (i.ok) assert.equal(i.actions[0].name, "issue");

    const r = buildRetireAction({
      issuer: "token.pxj",
      quantity: 1n,
      precision: 8,
      symbol: "PXJ",
      contract: "token.pxj",
    });
    assert.equal(r.ok, true);
    if (r.ok) assert.equal(r.actions[0].name, "retire");

    assert.equal(
      buildIssueAction({
        issuer: "token.pxj",
        to: "alice",
        quantity: MAX_AMOUNT + 1n,
        precision: 8,
        symbol: "PXJ",
      }).ok
    , false);

    assert.equal(actionsDoNotTrackSupply(), true);
  });
});
