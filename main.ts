// One-Line Memecoin Pitch.
// Writes the invented memecoin's one-sentence pitch to the output path
// (OUTPUT_PATH env var, default /output/entry.txt) and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The joke: a coin that takes itself completely seriously about the one
// thing memecoins never do — apologize in advance. The name and the pitch
// need each other: only SorryCoin could have a whitepaper of "oops".
const pitch =
  "SorryCoin ($SRY): the first memecoin that says sorry before it rugs you — our entire whitepaper is just the word 'oops' 400 times.";

const outPath = process.env.OUTPUT_PATH || "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, pitch, "utf8");
console.log(pitch);
