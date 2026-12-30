import { describe, expect, it } from "vitest";
import {
  actionsDoNotTrackSupply,
  buildCreateAction,
  buildIssueAction,
  buildRetireAction,
  formatQuantity,
} from "./tokenActions";
import { MAX_AMOUNT } from "./supply";

describe("tokenActions", () => {
  it("formats precision 8 and builds create/issue/retire", () => {
    expect(formatQuantity(1_0000_0000n, 8, "PXJ")).toBe("1.00000000 PXJ");

    const c = buildCreateAction({
      issuer: "token.pxj",
      maximumSupply: 1_000_000_0000_0000n,
      precision: 8,
      symbol: "PXJ",
      contract: "token.pxj",
    });
    expect(c.ok).toBe(true);
    if (c.ok) {
      expect(c.actions[0].name).toBe("create");
      expect(c.executed).toBe(false);
    }

    const i = buildIssueAction({
      issuer: "token.pxj",
      to: "alice",
      quantity: 100_0000_0000n,
      precision: 8,
      symbol: "PXJ",
      contract: "token.pxj",
    });
    expect(i.ok).toBe(true);
    if (i.ok) expect(i.actions[0].name).toBe("issue");

    const r = buildRetireAction({
      issuer: "token.pxj",
      quantity: 1n,
      precision: 8,
      symbol: "PXJ",
      contract: "token.pxj",
    });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.actions[0].name).toBe("retire");

    expect(
      buildIssueAction({
        issuer: "token.pxj",
        to: "alice",
        quantity: MAX_AMOUNT + 1n,
        precision: 8,
        symbol: "PXJ",
      }).ok
    ).toBe(false);

    expect(actionsDoNotTrackSupply()).toBe(true);
  });
});
