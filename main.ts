/* Scene v2: a smug orange tabby in tiny white gloves uses tweezers to plant
   sofa stuffing and shredded teal fabric on a sleeping innocent golden dog,
   wrecked teal sofa behind them, glancing at the viewer: case closed.
   It definitely didn't touch the sofa - the dog obviously did. */
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
/* v2 hinge: framing the dog, not merely denying the sofa. */
