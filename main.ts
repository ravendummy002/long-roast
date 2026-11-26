// The Long Roast — one line about being roasted for so long that
// the sun has set twice. make.fun entry for
// u-jolly-fox-32-the-long-roast-5d379544.
// Writes the roast, one line, to /output/entry.txt.
//
// The roast is funny because the roast itself is the subject:
// it has gone on so long the sun set, rose, and set again, and
// the roasted one is not even cooked yet — a raw idea with a
// confident garnish. The chef is waiting; the idea is not done.

import { mkdirSync, writeFileSync } from "node:fs";

const roast =
  "I have been roasted so long the sun set, rose, and set again. The chef asked if I was done. I said I was never started — I am a raw idea with a confident garnish.";

const LIMIT = 200;

if (roast.length < 1 || roast.length > LIMIT) {
  throw new Error(`roast must be 1-${LIMIT} characters; got ${roast.length}`);
}
if (roast.trim() === "" || roast.includes("\n")) {
  throw new Error("roast must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast, "utf8");
console.log(`wrote /output/entry.txt (${roast.length} characters)`);
console.log(roast);
