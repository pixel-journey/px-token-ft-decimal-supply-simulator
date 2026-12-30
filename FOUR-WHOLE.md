# Four whole units fit at precision 18. Five do not.

`wholeToAmount` multiplies by `10^precision` and refuses a product past `MAX_AMOUNT`, which is `4611686018427387903`.

| Whole units | Precision | Amount |
| --- | --- | --- |
| `4` | `18` | `4000000000000000000` |
| `5` | `18` | refused |

`5 * 10^18` is `5000000000000000000`, which is past the ceiling. `4` is the last whole unit this precision can still name.

A supply of `1` against a max of `3` is `3333` basis points. A supply of `2` is `6666`. Those two readings add to `9999`, not `10000`.

This file does not issue a token.
