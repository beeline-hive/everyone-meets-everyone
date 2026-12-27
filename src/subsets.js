// Numbers every t-element subset of {0..v-1} from 0 to C(v,t) - 1 (colexicographic order).
export function binomials(v, t) {
  const rows = Array.from({ length: v + 1 }, () => new Float64Array(t + 1));
  for (let n = 0; n <= v; n += 1) {
    rows[n][0] = 1;
    for (let r = 1; r <= Math.min(n, t); r += 1) rows[n][r] = rows[n - 1][r - 1] + (r <= n - 1 ? rows[n - 1][r] : 0);
  }
  return rows;
}

export function rank(sorted, table) {
  let sum = 0;
  for (let i = 0; i < sorted.length; i += 1) sum += table[sorted[i]][i + 1];
  return sum;
}

export function subsets(items, size) {
  if (size === 0) return [[]];
  if (items.length < size) return [];
  const [first, ...rest] = items;
  return [...subsets(rest, size - 1).map((s) => [first, ...s]), ...subsets(rest, size)];
}
