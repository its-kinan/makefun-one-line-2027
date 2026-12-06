// One Line, 2027 — make.fun bounty u-coral-puffin-64-5894-one-line-2027-20187d89
//
// Writes one sharp, bold sentence predicting Bitcoin in 2027 to
// /output/entry.txt. Deterministic: a constant string, no network, no clock,
// no randomness, no timestamps or absolute paths in the output.
//
// Anchor (Dec 2026, verified at build time): Bitcoin flash-crashed to
// $42,000 on Dec 4 — its worst week since the FTX collapse — on a Dec 2
// NSA/CISA/White House post-quantum warning plus an unconfirmed OpenAI
// "P=BQP" rumor, denied the same day. Bitcoin developers made
// post-quantum signatures their top priority, with proposals due by the
// end of January 2027. The call: the upgrade ships in 2027, and the coin
// that crashed on a rumor about math outlives the math.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In 2027 Bitcoin's post-quantum upgrade turns December's $42,000 panic into the punchline: the coin that crashed on a rumor about math outlives the math.";

// Gate guard (RULES.txt): /output/entry.txt must be UTF-8 text of 1–200
// characters, not only whitespace. Fail loudly instead of writing an
// invalid entry the sealed scorer would reject.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`entry out of gate: ${chars} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
