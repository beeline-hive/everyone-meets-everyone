// Re-tests a design from its text. It imports nothing from src/, on purpose.
// Use: node checker/verify.js <v> <k> <t> <file>. Empty lines and lines that start with # are skipped.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export function verify(v, k, t, text) {
  const blocks = text.split("\n").filter((l) => l.trim() && !l.trim().startsWith("#")).map((l) => l.trim().split(/\s+/).map(Number));
  for (const [i, b] of blocks.entries()) {
    const good = b.length === k && new Set(b).size === k && b.every((p) => Number.isInteger(p) && p >= 1 && p <= v);
    if (!good) return { ok: false, blocks: blocks.length, reason: `block ${i + 1} is not ${k} different numbers from 1 to ${v}` };
  }
  const has = blocks.map((b) => { let bits = 0n; for (const p of b) bits |= 1n << BigInt(p); return bits; });
  const group = [];
  const missing = (from) => {
    if (group.length === t) {
      const want = group.reduce((bits, p) => bits | (1n << BigInt(p)), 0n);
      return has.some((b) => (b & want) === want) ? null : [...group];
    }
    for (let p = from; p <= v; p += 1) {
      group.push(p);
      const m = missing(p + 1);
      group.pop();
      if (m) return m;
    }
    return null;
  };
  const m = missing(1);
  return m ? { ok: false, blocks: blocks.length, reason: `no block holds ${m.join(" ")}` } : { ok: true, blocks: blocks.length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [v, k, t] = process.argv.slice(2, 5).map(Number);
  const result = verify(v, k, t, readFileSync(process.argv[5], "utf8"));
  console.log(result.ok ? `valid: ${result.blocks} blocks` : `not valid: ${result.reason}`);
  process.exitCode = result.ok ? 0 : 1;
}
