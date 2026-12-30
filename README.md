# FT precision 0–18 vs MAX_AMOUNT supply bounds

Issue/retire with precision edges and whole-unit scaling that cannot exceed `MAX_AMOUNT`. Pure TypeScript.

| Doc | Role |
| --- | --- |
| [EDUCATION.md](EDUCATION.md) | Why precision is a product constant |
| [WORKED-EXAMPLES.md](WORKED-EXAMPLES.md) | Tables |

```bash
npm test
```

MIT — Pixel Journey


## C++ Smart Contract (`contracts/src/px_decimal_supply.cpp`)

This repository now includes a compiling Antelope / WAX C++17 contract (`px_decimal_supply`) built deterministically in CI via `waxteam/cdt:v5.0.3wax02-v4.1.0`.

- **Status**: Educational example — not deployed on WAX mainnet and not audited.
- **Why precision matters on Antelope**: `eosio::asset` stores amounts in signed 64-bit integers capped at `asset::max_amount = 2^62 - 1 = 4,611,686,018,427,387,903`. Choosing 18 decimals (EVM-style) leaves room for only **4 whole tokens**, whereas 8 decimals (WAX standard) supports **~46.1 billion whole tokens**. Call the read-only `maxwhole(precision)` action to compute the exact bound.

### Read More

- [WAX Developer Docs — Tokens & Precision](https://docs.wax.io/build/dapp-development/smart-contract-quickstart/)
- [Antelope `eosio::asset` Reference](https://docs.antelope.io/)
