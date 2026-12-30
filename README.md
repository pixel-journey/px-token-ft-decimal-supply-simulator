# FT precision 0–18 vs MAX_AMOUNT supply bounds

Issue/retire with precision edges and whole-unit scaling that cannot exceed `MAX_AMOUNT`. Pure TypeScript.

Four whole units at precision `18` are `4000000000000000000`. Five units do not fit. A supply of `1` against a max of `3` is `3333` bps, and `2` is `6666`. [FOUR-WHOLE.md](FOUR-WHOLE.md).

| Doc | Role |
| --- | --- |
| [EDUCATION.md](EDUCATION.md) | Why precision is a product constant |
| [WORKED-EXAMPLES.md](WORKED-EXAMPLES.md) | Tables |

```bash
npm test
```

MIT — Pixel Journey
