// Sorts targets, each written as in data/targets.json: [v, k, t, size, proven lower bound, date].
// Gives a new list with the smallest gap between size and lower bound first, then by size, v and k.
export function closest(targets, t = "all") {
  return targets
    .filter((target) => t === "all" || target[2] === t)
    .sort((a, b) => (a[3] - a[4]) - (b[3] - b[4]) || a[3] - b[3] || a[0] - b[0] || a[1] - b[1]);
}
