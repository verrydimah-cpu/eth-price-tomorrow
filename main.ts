// ETH Tomorrow: Sharpest Price Call Wins
// Entry for make.fun competition
// u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0
//
// Target: where ETH trades tomorrow, Monday 2026-12-07, the day
// after entries close (2026-12-06T16:40:00Z). The judge rewards a
// clear call, a causal mechanism and a precise invalidation level,
// not the call that happens to land closest.
//
// Reference spot checked 2026-12-06 ~00:40 UTC:
//   CoinGecko $1,336.50 (24h -5.15%), Kraken last $1,335.29,
//   Coinbase $1,335.475.
// Call: $1,395 — a bounce as the leveraged-long flush resets
// funding and Monday's reopening of US spot-ETF desks brings spot
// buying back into thin post-flush liquidity, forcing shorts to
// cover through the $1,360-$1,380 breakdown supply.
// Invalidation: a 1-hour close below $1,300.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Call: ETH rises to $1,395 tomorrow, Mon 7 Dec. Thesis: today's 5% flush to $1,335 liquidated crowded leveraged longs, resetting funding and leaving late shorts crowded into thin weekend liquidity; when US spot-ETF desks reopen Monday, returning spot buying must lift offers through the $1,360-$1,380 supply left by the breakdown, and short covering accelerates the move. Invalidation: a 1-hour close below $1,300 kills it - that accepts the flush low, proves sellers still control flow, and the bounce thesis is wrong.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
// Create the directory if needed, but never remove it: the grader
// may hand us a mounted output directory (removing it raises EBUSY).
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
