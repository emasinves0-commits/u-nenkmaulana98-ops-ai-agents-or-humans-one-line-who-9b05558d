// AI Agents or Humans: One Line — Who Earns More by 2027?
//
// The entry takes the human side on a payment-rail mechanism: an agent
// cannot be the legal owner of earnings, so the money it generates is
// income for the human who owns the account it lands in. Agents will do
// more of the work by 2027; humans will still do more of the earning,
// because earning requires a name on the account.
//
// Node and Bun compatible: node:fs only. Writes the one line to
// $MAKEFUN_OUTPUT_DIR/entry.txt, falling back to /output/entry.txt.
// The mode is pinned to 0644 so the grader reads the same bytes on
// every run, whatever umask the sandbox starts with.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Humans earn more by 2027: an AI agent still can't open a bank account, so every dollar it makes is deposited to a human.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);

console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
