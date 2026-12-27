import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { binomials, rank, subsets } from "../src/subsets.js";
import { anneal } from "../src/anneal.js";
import { verify } from "../checker/verify.js";

const FANO = "1 2 3\n1 4 5\n1 6 7\n2 4 6\n2 5 7\n3 4 7\n3 5 6\n";
const targets = JSON.parse(readFileSync(new URL("../data/targets.json", import.meta.url), "utf8"));

test("every group of 3 out of 9 gets its own number", () => {
  const table = binomials(9, 3);
  const numbers = subsets([...Array(9).keys()], 3).map((s) => rank(s, table)).sort((a, b) => a - b);
  assert.deepEqual(numbers, [...Array(84).keys()]);
});

test("the checker accepts the Fano plane", () => {
  assert.deepEqual(verify(7, 3, 2, FANO), { ok: true, blocks: 7 });
});

test("the checker names a pair that no block holds", () => {
  assert.equal(verify(7, 3, 2, FANO.replace("3 5 6\n", "")).reason, "no block holds 3 5");
});

test("the checker refuses a repeated point and a point outside the range", () => {
  assert.match(verify(7, 3, 2, FANO.replace("1 2 3", "1 2 2")).reason, /^block 1 /);
  assert.match(verify(7, 3, 2, FANO.replace("1 2 3", "1 2 8")).reason, /^block 1 /);
});

test("the checker skips a comment line, and still finds a bad block", () => {
  assert.deepEqual(verify(7, 3, 2, `# C(7,3,2)\n${FANO}`), { ok: true, blocks: 7 });
  assert.match(verify(7, 3, 2, `# C(7,3,2)\n1 2\n${FANO}`).reason, /^block 1 /);
});

test("the search finds the Fano plane, and the same seed gives the same design", () => {
  const options = { v: 7, k: 3, t: 2, size: 7, seed: 1, steps: 200_000 };
  const run = anneal(options);
  assert.equal(run.found, true);
  assert.equal(verify(7, 3, 2, run.blocks.map((b) => b.join(" ")).join("\n")).ok, true);
  assert.deepEqual(anneal(options), run);
});

test("the search does not claim a design that cannot exist", () => {
  assert.equal(anneal({ v: 7, k: 3, t: 2, size: 6, seed: 1, steps: 20_000 }).found, false);
});

test("every target is still open: its size is above the proven lower bound", () => {
  assert.ok(targets.length > 1000);
  const settled = ["14,6,3", "24,6,2", "26,9,3", "47,7,2", "86,15,2", "87,15,2"];
  assert.deepEqual(targets.filter((x) => settled.includes(x.slice(0, 3).join())), [], "a settled value is not a target");
  for (const [v, k, t, size, lower] of targets) assert.ok(v > k && k > t && size > lower, `C(${v},${k},${t})`);
});

test("every file in records/ is a valid design with the size in its name", () => {
  for (const name of readdirSync(new URL("../records/", import.meta.url)).filter((n) => n.endsWith(".txt"))) {
    const [v, k, t, size] = name.match(/\d+/g).map(Number);
    const text = readFileSync(new URL(`../records/${name}`, import.meta.url), "utf8");
    assert.deepEqual(verify(v, k, t, text), { ok: true, blocks: size }, name);
  }
});
