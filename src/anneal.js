import { binomials, rank, subsets } from "./subsets.js";
import { seeded } from "./random.js";

const START_HEAT = 0.8;
const END_HEAT = 0.12;

// Looks for `size` blocks of k points out of v that together hold every group of t points.
// A step swaps one point of one block. The score is the number of groups that no block holds.
export function anneal({ v, k, t, size, seed, steps }) {
  const random = seeded(seed);
  const pick = (n) => Math.floor(random() * n);
  const table = binomials(v, t);
  const held = new Uint16Array(table[v][t]);
  const parts = subsets([...Array(k - 1).keys()], t - 1);
  const group = new Array(t);

  // The numbers of all groups made of `point` and t - 1 points of `others`.
  const groupsWith = (point, others) => parts.map((part) => {
    for (let i = 0; i < part.length; i += 1) group[i] = others[part[i]];
    group[t - 1] = point;
    return rank(group.sort((a, b) => a - b), table);
  });

  const blocks = Array.from({ length: size }, () => {
    const points = [...Array(v).keys()];
    for (let i = 0; i < k; i += 1) {
      const j = i + pick(v - i);
      [points[i], points[j]] = [points[j], points[i]];
    }
    return points.slice(0, k);
  });
  for (const block of blocks) for (const s of subsets([...block].sort((a, b) => a - b), t)) held[rank(s, table)] += 1;

  let missing = held.reduce((n, count) => n + (count === 0 ? 1 : 0), 0);
  let best = missing;
  let step = 0;
  for (; step < steps && missing > 0; step += 1) {
    const heat = START_HEAT * (END_HEAT / START_HEAT) ** (step / steps);
    const block = blocks[pick(size)];
    const at = pick(k);
    const enter = pick(v);
    if (block.includes(enter)) continue;
    const others = block.filter((_, i) => i !== at);
    const lost = groupsWith(block[at], others);
    const won = groupsWith(enter, others);
    let change = 0;
    for (const g of lost) if (held[g] === 1) change += 1;
    for (const g of won) if (held[g] === 0) change -= 1;
    if (change > 0 && random() >= Math.exp(-change / heat)) continue;
    for (const g of lost) held[g] -= 1;
    for (const g of won) held[g] += 1;
    block[at] = enter;
    missing += change;
    best = Math.min(best, missing);
  }
  const sorted = blocks.map((b) => b.map((p) => p + 1).sort((a, c) => a - c));
  return { found: missing === 0, missing, best, steps: step, blocks: sorted };
}
