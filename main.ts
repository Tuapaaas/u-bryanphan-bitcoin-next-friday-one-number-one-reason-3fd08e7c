// Bitcoin Next Friday: One Number, One Reason
// One line only: a single closing-price call for next Friday plus the one
// mechanism I expect to drag price toward it.
//
// Where spot sits going in: Bitcoin trades near $47,600 on Sunday,
// Dec 13, 2026, still digesting a Fed rate hike on Dec 9 and a CPI
// print on Dec 10. Risk appetite is thin, so the near-term path is
// more about positioning flows than about fresh macro conviction.
//
// The Friday in question is Dec 18, 2026. That morning the weekly
// Deribit options expiry settles at 08:00 UTC, and the board read on
// Dec 12 put max pain at $52,000, with roughly 30,469 BTC of open
// interest (about $1.44B notional) and a put/call ratio of 0.76.
// Monthly IBIT options expire the same day, so two expiry clocks
// point at the same session.
//
// Why spot should drift up but stall short of max pain: as expiry
// approaches, dealer hedging tends to pull price toward the strike
// where option holders lose the most, which here sits well above
// spot. That magnet argues for a grind higher into Friday. The
// ceiling is the rest of the calendar: the Bank of Japan decides
// across Dec 17-18 and the ECB on Dec 17, and either one can keep
// global liquidity tight enough that buyers stop short of $52,000.
// Net call: a hedging-led lift that fades before max pain, landing
// the Friday close at $50,800.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Bitcoin closes next Friday, Dec 18, at $50,800: dealer hedging toward the $52,000 max pain on that day's Deribit weekly expiry drags spot up from $47,600.";

// The bounty caps the entry at one short line; fail loudly rather
// than writing something the grader would reject for length.
const MAX_ENTRY_CHARS = 160;

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function main(): void {
  if (ENTRY_LINE.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `entry line is ${ENTRY_LINE.length} chars, limit is ${MAX_ENTRY_CHARS}`,
    );
  }

  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });

  // Empty only the contents: the output dir may be a mounted volume,
  // so removing the directory itself can fail; its entries are ours.
  for (const name of readdirSync(outputDir)) {
    rmSync(join(outputDir, name), { recursive: true, force: true });
  }

  writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE, "utf8");
}

main();
