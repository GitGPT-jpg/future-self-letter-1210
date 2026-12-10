// Letter to Your Future Self: One Crypto Lesson — make.fun bounty entry.
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22+ standard library only. Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Angle: not the generic risk warning, but the specific self-deception
// every leveraged trader recognizes — the exit plan that never survives greed.
const LINE =
  "Dear future me: the leverage wasn't the mistake — believing you'd be the one person who'd know when to get out was.";

if (LINE.includes("\n")) throw new Error("entry must be a single line");
if (LINE.length < 1 || LINE.length > 140)
  throw new Error(`entry must be 1-140 chars, got ${LINE.length}`);
if (LINE.trim() !== LINE) throw new Error("entry must not have leading or trailing spaces");
if (!LINE.endsWith(".")) throw new Error("entry must end with a full stop");

writeFileSync(join(outDir, "entry.txt"), LINE + "\n");
console.log(`wrote entry.txt (${LINE.length} chars)`);
