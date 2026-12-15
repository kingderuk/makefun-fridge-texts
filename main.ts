// The Fridge Texts at 3AM. The fridge has watched its owner open
// the door twice tonight, stare, and take nothing, so at 3am it
// finally texts back: dry, a little needy, and very much awake.
// One short line, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "hey. you opened me twice tonight and took nothing. i'm not a " +
  "screensaver. either eat something or let me sleep in peace.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
