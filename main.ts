// Your Game Character's One-Line Yelp Review of How You Play
// A make.fun entry: the character reviews the player, one star, no mercy.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review is assembled the way the character would file it:
// a star rating, the grievances, and a closing verdict.
const review = {
  stars: "★☆☆☆☆",
  grievances:
    "Died 47 times to the same pit, blamed my jump, then left me AFK in a boss arena while eating noodles.",
  verdict: "Would not respawn for this player again.",
};

const line = [review.stars, review.grievances, review.verdict].join(" ");

// The gate requires 1-199 characters on a single line; fail loudly
// instead of writing an entry the competition would reject.
const charCount = [...line].length;
if (charCount < 1 || charCount > 199) {
  throw new Error(`review must be 1-199 characters, got ${charCount}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("review must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
