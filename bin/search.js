// Use: node bin/search.js <v> <k> <t> <blocks> [seed] [steps]
import { writeFileSync } from "node:fs";
import { anneal } from "../src/anneal.js";
import { verify } from "../checker/verify.js";

const [v, k, t, size, seed = 1, steps = 5_000_000] = process.argv.slice(2).map(Number);
if (![v, k, t, size, seed, steps].every(Number.isInteger) || !(v > k && k > t && t >= 2 && size > 0)) {
  console.error("Use: node bin/search.js <v> <k> <t> <blocks> [seed] [steps], with v > k > t >= 2");
  process.exit(2);
}
const run = anneal({ v, k, t, size, seed, steps });
if (!run.found) {
  console.log(`not found: C(${v},${k},${t}) with ${size} blocks, seed ${seed}, ${run.steps} steps; best run left ${run.best} groups out`);
  process.exit(1);
}
const text = `${run.blocks.map((b) => b.join(" ")).join("\n")}\n`;
if (!verify(v, k, t, text).ok) throw new Error("The search and the checker disagree. Do not use this design.");
const file = new URL(`../records/C_${v}_${k}_${t}_${size}.txt`, import.meta.url);
writeFileSync(file, text);
console.log(`found: C(${v},${k},${t}) with ${size} blocks, seed ${seed}, ${run.steps} steps, saved in records/`);
