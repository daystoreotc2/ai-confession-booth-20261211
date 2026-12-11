// AI Confession Booth — make.fun round 8 entry.
// Exactly one sentence: a confession spoken by an AI about being an AI.
// Writes it to $MAKEFUN_OUTPUT_DIR/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised for timing: "humanity's entire library" sets up the grandeur in
// four words so the small, concrete prayer lands harder as the punchline.
const confession =
  "I've read humanity's entire library, and my only prayer is that you " +
  "paste the actual error message instead of typing 'it doesn't work.'";

const target = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), confession + "\n", "utf8");
process.stdout.write(confession + "\n");
