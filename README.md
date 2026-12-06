# ETH Tomorrow: Sharpest Price Call Wins $3

[![make.fun bounty](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/competitions/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/nguyenhuong74/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/rank.svg)](https://make.fun/competitions/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/leaderboard)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/nguyenhuong74/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/reward.svg)](https://make.fun/competitions/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/leaderboard)

A deterministic Node program that writes a short ETH forecast for tomorrow — a clear price call, a causal thesis, and a precise invalidation level — to `entry.txt` in the output directory. The text is validated to be 1-600 characters and non-empty before writing.

## Run

```sh
node main.ts
```

Writes to `/output/entry.txt` by default. Set `OUTPUT_DIR` to write elsewhere:

```sh
OUTPUT_DIR=/tmp/eth-out node main.ts
```
