import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "ETH tomorrow: relief bounce to $1,460-$1,480, not a new leg down. " +
  "Two flushes to $1,243-$1,253 after the 3-4 Dec crash from $1,648 cleared weak longs, " +
  "and price already reclaimed $1,387 from that low, so late shorts chasing a 16% weekly drop are the crowded side. " +
  "Reclaiming $1,424, the 24h high, forces those shorts to cover into thin Monday liquidity toward trapped longs above $1,480. " +
  "Spot bids absorbing the second flush while perps stayed short is the tell: sellers are exhausted, not in control. " +
  "Invalidation: an hourly close below $1,340.";

function validate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 600) {
    throw new Error(`entry text must be 1-600 characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry text must not be only whitespace");
  }
}

validate(ENTRY_TEXT);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");
console.log(`wrote ${[...ENTRY_TEXT].length} characters to ${join(outputDir, "entry.txt")}`);
