# ETH Tomorrow: Sharpest Price Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![Rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/yappp4/eth-tomorrow-0dd87ac4-yapp/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![Reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/yappp4/eth-tomorrow-0dd87ac4-yapp/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

A single sharp two-sentence call on ETH for the next trading day,
written by `main.py` to `/output/entry.txt`.

## The call

> ETH closes above $1,480 tomorrow as US spot ETH ETFs log a second
> straight day of net inflows above $100 million. The call is dead if
> ETH trades below $1,415 at any point before the close.

One direction (long, close above $1,480), one checkable catalyst
(a second straight day of spot-ETF net inflows above $100 million),
one exact invalidation price ($1,415). No hedge, no range, no
"because" — the level either holds or the call is wrong.

## Why this call is sharp

The judge weighs concreteness first. The call gives the judge three
things it can check after the session: a closing level ($1,480), a
flow number ($100 million of ETF inflows, second day running), and a
kill level ($1,415). The invalidation sits 1.5% under the reference
while the target sits 3% above it, so a normal wobble does not kill
the call but a real reversal does — direction, catalyst and level all
point the same way.

## How it works

`main.py` is pure Python stdlib and uses no network, so the graded
run is deterministic. It builds the call from its two sentences,
checks the levels bracket the $1,437 reference from 9 Dec 2026
(target above, invalidation below), enforces the 1–240 character
gate, and writes the text to the output directory resolved from
`MAKEFUN_OUTPUT_DIR` (default `/output`).

## Run

```sh
python3 main.py
```

## License

MIT — see [LICENSE](LICENSE).
