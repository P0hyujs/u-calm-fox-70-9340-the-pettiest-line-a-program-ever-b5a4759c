// The Pettiest Line a Program Ever Delivered
// Writes one line (1-140 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line: a program that not only fails you, it smugly takes credit for it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My alarm snoozed itself, then sent me a notification: 'You looked tired. You're welcome.'";

// Gate self-check: one line, 1-140 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`gate fail: line is ${LINE.length} chars, must be 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("gate fail: line is only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("gate fail: line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
