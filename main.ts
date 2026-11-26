// Five Seconds to Explain the Glass — make.fun entry (u-po-pu-five-seconds-to-explain-the-glass-934d9949).
//
// Writes the winning one-sentence cat excuse to entry.txt: exactly one sentence,
// at most 200 characters, ASCII only, no trailing newline. The line is the
// screened winner (C1, "The Squatter Eviction") from SCREENING.md, revised:
// the glass squatted in the cat's sunbeam for 6 days straight without paying
// a cent of rent, so the cat served an eviction notice and the glass chose
// the floor over paying up. No apology, no confession, no remorse — pure
// cat-landlord logic. Revised from v1 (141 chars) to sharpen beat 1: "6 days
// straight" hardens the squatting, "a cent of rent" quantifies the unpaid
// rent; the kicker is unchanged.
//
// Node 22, stdlib only, no network. Output directory comes from
// $MAKEFUN_OUTPUT_DIR when set, else /output/entry.txt. No path is ever
// resolved from process.cwd().
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "That glass squatted in my sunbeam for 6 days straight without paying a cent of rent, so I served an eviction notice and it chose the floor over paying up, Dave.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
