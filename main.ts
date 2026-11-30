import { mkdirSync, writeFileSync } from "node:fs";

// The funniest dating-app bio a robot vacuum cleaner would write about
// itself: it maps your place on date one, remembers the couch, and owns
// up to exactly one eaten sock. The turn lands on the last sentence.
const ENTRY =
  "I'll map your apartment on the first date, remember where your couch is, and eat exactly one sock. The sock is non-negotiable.";

// The gate only accepts UTF-8 text of 1 to 160 characters, not only
// whitespace, so refuse to write anything that would fail it instead of
// silently shipping a bad entry.
const bio = ENTRY.trim();
if (bio.length < 1 || bio.length > 160) {
  throw new Error(`bio is ${bio.length} characters, outside the 1-160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bio, "utf8");
