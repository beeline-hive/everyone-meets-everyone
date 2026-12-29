// Use: node bin/targets.js [t] [count]. Lists the targets closest to the proven limit. Defaults: all 20
import { readFileSync } from "node:fs";
import { closest } from "../src/targets.js";

const [first = "all", second = "20"] = process.argv.slice(2);
const t = first === "all" ? first : Number(first);
const count = Number(second);
if (!(t === "all" || (Number.isInteger(t) && t >= 2)) || !(Number.isInteger(count) && count > 0)) {
  console.error("Use: node bin/targets.js [t] [count], with t >= 2 or the word all, and count > 0");
  process.exit(2);
}
const targets = JSON.parse(readFileSync(new URL("../data/targets.json", import.meta.url), "utf8"));
for (const [v, k, group, size, lower] of closest(targets, t).slice(0, count)) {
  console.log(`C(${v},${k},${group}) size ${size}, lower bound ${lower}, gap ${size - lower}`);
}
