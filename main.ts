/* Scene: an orange tabby sits primly beside a wrecked teal sofa - claw ribbons,
   bursting stuffing, a toppled cushion, fur everywhere, stuffing on its own
   head and paws - wearing complete deadpan innocence. It definitely didn't. */
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
