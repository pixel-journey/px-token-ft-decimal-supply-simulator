/**
 * Educational eosio.token-style action shapes for the FT supply lab.
 * Does not broadcast. Quantity strings use the lab's precision.
 */

import { MAX_AMOUNT, assertPrecision, assertSymbol } from "./supply.ts";

export type Auth = { actor: string; permission: string };

export type ChainAction = {
  account: string;
  name: string;
  authorization: Auth[];
  data: Record<string, unknown>;
};

const NAME = /^(?!.*\.\.)(?!\.)(?!.*\.$)[a-z1-5.]{1,12}$/;

/** Format integer units as "1.00000000 SYMBOL" with fixed precision. */
export function formatQuantity(
  amount: bigint,
  precision: number,
  symbol: string
): string {
  assertPrecision(precision);
  assertSymbol(symbol);
  if (amount < 0n || amount > MAX_AMOUNT) {
    throw new Error("amount out of range");
  }
  const neg = amount < 0n;
  const abs = neg ? -amount : amount;
  const s = abs.toString().padStart(precision + 1, "0");
  const whole = precision === 0 ? s : s.slice(0, -precision);
  const frac = precision === 0 ? "" : "." + s.slice(-precision);
  return `${neg ? "-" : ""}${whole}${frac} ${symbol}`;
}

export function buildCreateAction(input: {
  issuer: string;
  maximumSupply: bigint;
  precision: number;
  symbol: string;
  /** Token contract account; often same as issuer for custom FT */
  contract?: string;
  permission?: string;
}):
  | { ok: false; reason: string }
  | { ok: true; actions: ChainAction[]; executed: false } {
  try {
    assertSymbol(input.symbol);
    assertPrecision(input.precision);
  } catch (e) {
    return { ok: false, reason: e instanceof Error ? e.message : "bad spec" };
  }
  if (!NAME.test(input.issuer)) {
    return { ok: false, reason: "issuer must be an Antelope name" };
  }
  if (input.maximumSupply <= 0n || input.maximumSupply > MAX_AMOUNT) {
    return { ok: false, reason: "maximum_supply must be 1..MAX_AMOUNT" };
  }
  const contract = input.contract ?? input.issuer;
  if (!NAME.test(contract)) {
    return { ok: false, reason: "contract must be an Antelope name" };
  }

  return {
    ok: true,
    executed: false,
    actions: [
      {
        account: contract,
        name: "create",
        authorization: [
          { actor: input.issuer, permission: input.permission ?? "active" },
        ],
        data: {
          issuer: input.issuer,
          maximum_supply: formatQuantity(
            input.maximumSupply,
            input.precision,
            input.symbol
          ),
        },
      },
    ],
  };
}

export function buildIssueAction(input: {
  to: string;
  quantity: bigint;
  precision: number;
  symbol: string;
  memo?: string;
  contract?: string;
  /** Who authorizes issue (issuer) */
  issuer: string;
  permission?: string;
}):
  | { ok: false; reason: string }
  | { ok: true; actions: ChainAction[]; executed: false } {
  try {
    assertSymbol(input.symbol);
    assertPrecision(input.precision);
  } catch (e) {
    return { ok: false, reason: e instanceof Error ? e.message : "bad spec" };
  }
  if (!NAME.test(input.to) || !NAME.test(input.issuer)) {
    return { ok: false, reason: "to and issuer must be Antelope names" };
  }
  if (input.quantity <= 0n || input.quantity > MAX_AMOUNT) {
    return { ok: false, reason: "quantity must be 1..MAX_AMOUNT" };
  }
  const memo = input.memo ?? "";
  if (memo.length > 256) {
    return { ok: false, reason: "memo must be ≤ 256 characters" };
  }
  const contract = input.contract ?? input.issuer;

  return {
    ok: true,
    executed: false,
    actions: [
      {
        account: contract,
        name: "issue",
        authorization: [
          { actor: input.issuer, permission: input.permission ?? "active" },
        ],
        data: {
          to: input.to,
          quantity: formatQuantity(
            input.quantity,
            input.precision,
            input.symbol
          ),
          memo,
        },
      },
    ],
  };
}

export function buildRetireAction(input: {
  quantity: bigint;
  precision: number;
  symbol: string;
  memo?: string;
  contract?: string;
  issuer: string;
  permission?: string;
}):
  | { ok: false; reason: string }
  | { ok: true; actions: ChainAction[]; executed: false } {
  try {
    assertSymbol(input.symbol);
    assertPrecision(input.precision);
  } catch (e) {
    return { ok: false, reason: e instanceof Error ? e.message : "bad spec" };
  }
  if (!NAME.test(input.issuer)) {
    return { ok: false, reason: "issuer must be an Antelope name" };
  }
  if (input.quantity <= 0n || input.quantity > MAX_AMOUNT) {
    return { ok: false, reason: "quantity must be 1..MAX_AMOUNT" };
  }
  const memo = input.memo ?? "";
  if (memo.length > 256) {
    return { ok: false, reason: "memo must be ≤ 256 characters" };
  }
  const contract = input.contract ?? input.issuer;

  return {
    ok: true,
    executed: false,
    actions: [
      {
        account: contract,
        name: "retire",
        authorization: [
          { actor: input.issuer, permission: input.permission ?? "active" },
        ],
        data: {
          quantity: formatQuantity(
            input.quantity,
            input.precision,
            input.symbol
          ),
          memo,
        },
      },
    ],
  };
}

/** Host must still enforce maxSupply via the pure issue() engine before packing. */
export function actionsDoNotTrackSupply(): true {
  return true;
}
