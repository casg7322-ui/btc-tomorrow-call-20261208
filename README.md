# BTC Tomorrow: Sharpest Price Call Wins

[![make.fun · u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/casg7322-ui/btc-tomorrow-call-20261208/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/casg7322-ui/btc-tomorrow-call-20261208/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

Entry for the make.fun bounty
[BTC Tomorrow: Sharpest Price Call Wins](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94).
The program writes one text file, `entry.txt`, containing tomorrow's
BTC call in two sentences: a committed direction and price path, the
single key catalyst for the next 24 hours with its mechanism, and an
exact invalidation price where the call is dead.

## The call

Entry title: Sweep to $44,800, the bounce midpoint — dead above $48,267

> Tomorrow BTC loses the Dec 8 low at $46,191 and sweeps to $44,800, the exact midpoint of the $40,833 to $48,767 bounce, as the 19:00 UTC dot plot prints a 2027 path hawkish beyond the priced-in 25bp hike, lifting the 10-year from 5.01% toward 5.15% and stopping out Dec 5-7 bounce longs. Dead on an hourly close above $48,267, the Dec 8 high.

342 UTF-8 characters, 2 sentences. The text above is identical to
the output of `main.ts`.

## Price snapshot

Source: Finnhub, Binance BTC/USDT. Timestamp: 2026-12-08 17:40:53
UTC. Spot at snapshot: **$46,909.55**.

Daily candles (UTC):

| Date | Open | High | Low | Close |
| --- | ---: | ---: | ---: | ---: |
| Dec 8 | 47,263.02 | 48,266.67 | 46,191.05 | — |
| Dec 7 | 46,428.48 | 48,766.96 | 45,867.57 | 47,185.30 |
| Dec 6 | 43,077.93 | 47,314.31 | 42,938.99 | 46,428.74 |
| Dec 5 | 45,500.00 | 45,937.50 | 40,832.87 | 43,078.71 |

Context: BTC crashed to $40,832.87 on Dec 5, bounced +19.4% to the
Dec 7 high of $48,766.96, and on Dec 8 (UTC) opened at $47,263.02,
reached a high of $48,266.67, and set a low of $46,191.05, with
spot at $46,909.55 at the 17:40:53 UTC snapshot. This snapshot is
recorded here as rationale only; the measured levels derived from
it appear in the entry text.

## Level arithmetic

Every price in the call is measured from the snapshot candles, not
picked by feel:

- Bounce leg: $40,832.87 (Dec 5 low) to $48,766.96 (Dec 7 high),
  stated in the call rounded as $40,833 to $48,767.
  Range = 48,766.96 - 40,832.87 = **$7,934.09**.
- Target: the exact midpoint of that bounce.
  ($40,833 + $48,767) / 2 = **$44,800**.
  Using unrounded candles: (40,832.87 + 48,766.96) / 2 = $44,799.92,
  stated in the call as **$44,800**.
- Path anchor: the Dec 8 low, $46,191.05, stated as **$46,191**.
  Losing that low confirms the fade off the Dec 8 high and opens
  the sweep to the midpoint, stopping out Dec 5-7 bounce longs.
- Invalidation: **$48,267**, the Dec 8 high of $48,266.67 rounded.
  The call is dead on an hourly close above $48,267 — a reclaim
  of the Dec 8 high on an hourly close, not a wick, kills the fade
  thesis. It is deliberately far tighter than a round $50,000
  invalidation, which would keep a dead fade alive through a full
  reclaim.

## Catalyst verification (tomorrow: Wed 9 Dec 2026)

The call's catalyst is the FOMC decision on **Wed 9 Dec 2026 at
19:00 UTC**, published with the Summary of Economic Projections /
dot plot. The market expects a 25bp hike to 4.00-4.25%, near-fully
priced (95-99% across futures/Polymarket reporting). The US
10-year is at 5.01% at snapshot time.

That pricing is the mechanism the call trades: the hike itself is
in the price, so the tradable surprise in the next 24 hours is the
2027 dot path. If the dots print a 2027 path hawkish beyond the
priced-in 25bp hike, the 10-year could push from 5.01% toward
5.15-5.25%, tightening financial conditions and stopping out the
longs who bought the Dec 5-7 bounce — which is the flow that
carries BTC through the Dec 8 low toward the $44,800 midpoint.
The call states the nearer 5.15% step; 5.25% is the upper end of
the range considered.

Other dated events on Dec 9 were considered and ranked below the
FOMC, whose dot plot dominates the 24-hour window.

## How the call was chosen

Candidate calls were scored in order on exact invalidation,
committed direction/path, 24h-specific catalyst with mechanism,
and single-thesis coherence. Drafts with a vague invalidation, a
two-sided hedge, a recap clause, or an unmeasured target were
killed. This v2 sharpens the v1 fade with fresh Dec 8 price
action: the path anchor moves to the measured Dec 8 low
($46,191), the target to the exact midpoint of the Dec 5-7
bounce ($44,800), the invalidation to an hourly close above the
measured Dec 8 high ($48,267), and the catalyst mechanism to a
measured 10-year level (5.01% toward 5.15%) tied to the hawkish
2027 dots beyond the near-fully priced 25bp hike.

## Run

Requires Node.js (no dependencies; plain TypeScript with Node type
stripping or any TS runner):

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

`main.ts` validates the call before writing: 1-400 UTF-8
characters, non-whitespace, 1-2 sentences; it exits non-zero if
validation fails. It writes only to `$MAKEFUN_OUTPUT_DIR`
(falling back to `/output`), creating the directory if needed, and
is deterministic — no clock, no randomness, no network, no writes
to the working directory. Repeated runs produce byte-identical
`entry.txt`.

---

Built for [make.fun](https://make.fun/?ref=e0ar5hn0) — referral: https://make.fun/?ref=e0ar5hn0
