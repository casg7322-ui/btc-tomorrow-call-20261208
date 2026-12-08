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

> BTC breaks the Dec 7 low at $45,868 and slips to $45,740 tomorrow as the 19:00 UTC dot plot keeps the 2027 path hawkish beyond the priced 25bp hike, lifting front-end yields and forcing Dec 5-7 bounce longs to cover. Dead above $48,770.

236 UTF-8 characters, 2 sentences. The text above is identical to
the output of `main.ts`.

## Price snapshot

Source: Finnhub, Binance BTC/USDT. Timestamp: 2026-12-08 03:17:39
UTC (10:17 WIB). Spot at snapshot: **$46,726.52**.

Daily candles (UTC):

| Date | Open | High | Low | Close |
| --- | ---: | ---: | ---: | ---: |
| Dec 7 | 46,428.48 | 48,766.96 | 45,867.57 | 47,185.30 |
| Dec 6 | 43,077.93 | 47,314.31 | 42,938.99 | 46,428.74 |
| Dec 5 | 45,500.00 | 45,937.50 | 40,832.87 | 43,078.71 |

24h range at snapshot: approx $46,067-$48,767. Context: BTC crashed
to $40,832.87 on Dec 5, bounced +19.4% to the Dec 7 high of
$48,766.96, and was fading -4.2% off that high at snapshot time;
-21% over 7 days. This snapshot is recorded here as rationale only;
it does not appear in the entry text.

## Level arithmetic

Every price in the call is measured from the snapshot candles, not
picked by feel:

- Bounce leg: $40,832.87 (Dec 5 low) to $48,766.96 (Dec 7 high).
  Range = 48,766.96 - 40,832.87 = **$7,934.09**.
- Target: the 38.2% retracement of that leg.
  48,766.96 - 0.382 x 7,934.09 = 48,766.96 - 3,030.82 = $45,736.14,
  stated in the call as **$45,740**.
- Path anchor: the Dec 7 low, $45,867.57, stated as **$45,868**.
  The 38.2% retrace sits just below that low, so the committed path
  is one move: break the Dec 7 low, extend to the measured retrace.
- Invalidation: **$48,770**, which is $3.04 beyond the measured
  Dec 7 high of $48,766.96. A trade above that price reclaims the
  bounce high and the fade thesis is dead. It is deliberately far
  tighter than a round $50,000 invalidation, which would sit
  $1,233.04 beyond the high and keep a dead fade alive through a
  full reclaim.
- For reference, the 50% retracement is $44,799.92. It is measured
  too, but it is the field's saturated headline target, so the call
  uses the sharper 38.2% level instead.

## Catalyst verification (tomorrow: Wed 9 Dec 2026)

The call's catalyst is the FOMC decision on **Wed 9 Dec 2026 at
14:00 ET = 19:00 UTC** (02:00 WIB Thu 10 Dec), published with the
Summary of Economic Projections / dot plot; Chair Warsh's press
conference follows at 19:30 UTC. The market expects a 25bp hike to
4.00-4.25% (from 3.75-4.00%), about 90% priced per CME FedWatch as
of Dec 2.

That pricing is the mechanism the call trades: the hike itself is
largely in the price, so the tradable surprise in the next 24 hours
is the 2027 dot path. If the dots keep 2027 hawkish beyond the
priced hike, front-end yields lift and the longs who bought the
Dec 5-7 bounce are forced to cover — which is the flow that carries
BTC through the Dec 7 low toward the 38.2% retrace.

Sources checked for this catalyst: federalreserve.gov FOMC calendar
(Dec 8-9 meeting), Saxo Fed preview dated 8 Dec, JPMorgan, and
Motley Fool dated Dec 3; CME FedWatch pricing as of Dec 2. Other
dated events on Dec 9 (RBNZ 01:00 UTC, Bank of Canada 14:45 UTC,
China CPI 01:30 UTC, Broadcom/Adobe earnings after the US close)
were considered and ranked below the FOMC, whose dot plot dominates
the 24-hour window; US CPI falls on Thu 10 Dec 13:30 UTC and is not
tomorrow's main event.

## How the call was chosen

Fifteen candidate calls across both directions were drafted and
scored in order on exact invalidation, committed direction/path,
24h-specific catalyst with mechanism, and single-thesis coherence.
Drafts with a vague invalidation, a two-sided hedge, a recap clause,
or an unmeasured target were killed. The winning fade beat the
runner-up long squeeze on catalyst alignment: with price fading
-4.2% off the Dec 7 high into a ~90%-priced hike, a hawkish hold of
the 2027 dot path is a smaller, sharper surprise than the dovish
dot surprise a squeeze through the high would require. It also
beats the field's common archetypes — long to $50,000 on a "dovish
FOMC" (against the priced hike, round unmeasured target) and fade
to $44,800 with invalidation above $50,000 (saturated target, lazy
invalidation) — on measured levels and catalyst specificity.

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
