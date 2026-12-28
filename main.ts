/*
 * v2 scene: a self-satisfied tabby wearing little white gloves leans over a
 * golden dog fast asleep, tweezers in paw, carefully placing tufts of
 * stuffing and torn teal upholstery onto the dog's fur. Behind them the
 * wrecked teal sofa tells one story; the cat's sideways glance at us tells
 * another. Case closed, apparently — the dog did it.
 */
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
/* v2 hinge: framing the dog, not merely denying the sofa. */
