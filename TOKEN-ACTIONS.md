# create / issue / retire (unsigned)

> **Trust:** `educational-reference`. `invariants/tokenActions.ts` does not broadcast.

| Pure engine | Wire shape |
| --- | --- |
| `createToken` | `buildCreateAction` |
| `issue` (checks maxSupply) | `buildIssueAction` |
| `retire` | `buildRetireAction` |

**Order for hosts**

1. Run pure `issue(state, amount)` so maxSupply cannot be exceeded offline.
2. Pack the matching unsigned action.
3. Fresh TAPOS + `session.transact`.

Quantity strings use fixed precision (WAX/PXJ teaching default **8**). `MAX_AMOUNT` is the lab int64 ceiling (`2^62 - 1`).

Companion ledger with open/close/transfer conservation: [px-token-balance-ledger](https://github.com/pixel-journey/px-token-balance-ledger).

## What this page will not claim

- That the action body enforces maxSupply by itself (the pure engine does).
- Live `get_currency_stats` after inclusion.
- A broadcast from this repository.
