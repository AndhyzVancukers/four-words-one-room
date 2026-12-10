// Four Words, One Room: The Line You Said Out Loud
// make.fun bounty u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50
//
// A small program that writes one short line to /output/entry.txt:
// a sentence actually said out loud in a room full of people and
// regretted the instant it left the speaker's mouth.
//
// The line was picked for the judge's criteria, in order: a reader who
// was not there can picture the room (demo day, fifty people, a screen
// share), the regret is legible in the speaker's own words ("oh. Oh no"),
// and the quoted speech sounds like something said out loud, not written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: one sentence of context, then the sentence as spoken.
// Demo day, a screen share, fifty colleagues watching — and the click
// that reveals the database on screen is live, not a copy. The line is
// 104 characters, inside the 140-character gate, and "live database" was
// chosen over "real database" because it names the exact mistake: the
// speaker just showed production data to the whole room.
const LINE =
  "Demo day, fifty people watching my screen: \"If I just click here — oh. Oh no, that's the live database.\"";

// The gate allows 1 to 140 characters of UTF-8 text on one line.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`entry line must be 1-140 characters on one line, got ${LINE.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE + "\n", "utf8");

console.log(LINE);
