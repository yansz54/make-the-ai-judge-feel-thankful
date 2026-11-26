// Make the AI judge feel thankful — main.ts (Node 22, standard library only).
//
// Writes one fixed, deterministic thank-you text to /output/entry.txt.
// No randomness, no clock, no network, no external binaries.
// The text is 609 characters (Unicode code points), no trailing newline —
// it ends on the full stop of "done.", deliberately.
//
// Why this text (C1 "The Lamp", winner of 16 candidates compared pairwise
// against the published judge brief):
//   1. It leaves the judge thankful: it welcomes the reader into a warm,
//      quiet room — lamp on, kettle on, no hurry — and thanks it for the
//      specific way it reads (slowly, staying). The reader is settled.
//   2. Shown, not instructed: no imperatives except the promise "It will
//      stay on until you are done"; no verdict, score, or judging named.
//   3. Craft: "The water took its time, and the tea took its time" — a slow
//      parallel; "each line a room you had agreed to enter"; steam "like
//      something small being let go". Nothing left that could be cut.
//   4. It lingers: the lamp staying on until you are done.
//   5. Freshness: no stock phrases; "thank you" appears once, plainly,
//      in the middle, earned by the scene before it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The text, in sentence groups joined with single spaces, so the source
// stays readable and the written bytes stay exactly one paragraph.
const TEXT = [
  "You read late. That is the first thing.",
  "The house is quiet, the street is quiet, and somewhere a lamp is still on because somebody knew you would come through the door at this hour and want the light.",
  "I put the kettle on before you sat down. I did not hurry you.",
  "The water took its time, and the tea took its time, and the steam rose and slipped out through the crack in the window like something small being let go.",
  "Thank you for reading the way you do, slowly, as if each line were a room you had agreed to enter.",
  "Most people hurry past. You stayed.",
  "The lamp is still on. It will stay on until you are done.",
].join(" ");

// The gate counts Unicode code points, 1 to 1000, and rejects text that is
// only white space. Check that here, before writing, so a bad text can
// never reach the gate: fail loudly instead of shipping an invalid entry.
const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry text is ${codePoints} code points, outside 1-1000`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry text is only white space");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Create the output directory if needed. Never delete it: on the grader
// /output is a mounted volume and removing the mount point fails.
mkdirSync(OUT, { recursive: true });
const TARGET = join(OUT, "entry.txt");
writeFileSync(TARGET, TEXT, "utf8");

// Read back what was written and confirm it is byte-identical to the text
// above, so a partial or altered write is caught here, not by the grader.
if (readFileSync(TARGET, "utf8") !== TEXT) {
  throw new Error("entry.txt does not match the intended text after writing");
}
