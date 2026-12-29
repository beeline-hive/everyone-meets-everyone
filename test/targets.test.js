import test from "node:test";
import assert from "node:assert/strict";
import { closest } from "../src/targets.js";

// Made-up targets. In the right order, each one beats the one before it on a later sorting rule.
const smallV = [40, 8, 3, 12, 11, "2026-01-01"];
const largeV = [50, 7, 2, 12, 11, "2026-01-01"];
const largeSize = [20, 6, 2, 30, 29, "2026-01-01"];
const largeGap = [10, 5, 3, 8, 6, "2026-01-01"];
const list = () => [largeGap, largeV, largeSize, smallV];

test("targets come by gap, then by size, then by v", () => {
  assert.deepEqual(closest(list()), [smallV, largeV, largeSize, largeGap]);
});

test("with equal gap, size and v, the smaller k comes first", () => {
  const largeK = [30, 9, 2, 20, 18, "2026-01-01"];
  const smallK = [30, 7, 2, 20, 18, "2026-01-01"];
  assert.deepEqual(closest([largeK, smallK]), [smallK, largeK]);
});

test("a number for t keeps only the targets with that t, and all keeps every one", () => {
  assert.deepEqual(closest(list(), 2), [largeV, largeSize]);
  assert.deepEqual(closest(list(), 3), [smallV, largeGap]);
  assert.deepEqual(closest(list(), 4), []);
  assert.deepEqual(closest(list(), "all"), closest(list()));
});

test("sorting the targets leaves the input list unchanged", () => {
  const input = list();
  const before = structuredClone(input);
  closest(input);
  closest(input, 2);
  assert.deepEqual(input, before);
});
