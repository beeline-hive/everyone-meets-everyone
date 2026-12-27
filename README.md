# Everyone Meets Everyone

Four friends have a table for three. How many dinners does it take until everyone has eaten with everyone? Three: Ana, Ben, Cléo; then Ana, Ben, Dan; then Ana, Cléo, Dan.

A harder one: 33 people and a table for 10. How many dinners does it take until every three people have eaten together? From 2018 the best answer in the public table was 66. In late 2026 two people published 65 ([28 November](https://github.com/sgrening/covering-33-10-3), [9 December](https://github.com/curiosityz/math-coverings)).

Such a plan is a covering design: groups of `k` out of `v` people, so that every `t` people are together in at least one group. The puzzle with four friends is written C(4,3,2), and the harder one C(33,10,3). One group is one dinner. This repository looks for designs with fewer groups than the best known ones. It has found no new record. Most results here will not be records: a faster search, a design that equals the best known size, and an honest report that a method did not work all count.

## Run it

Node.js 20 or later, nothing to install.

```
npm test
node bin/search.js 14 6 3 25
node checker/verify.js 14 6 3 records/C_14_6_3_25.txt
```

The search takes `v k t`, the number of groups, and optionally a seed and a number of steps. It writes each design that it finds to `records/`.

## How far the first search gets

On 2026-12-23 it ran on a random sample of 60 targets with 8 million steps for each try. 20 targets finished before the time was up. It reached the size in the table for 4 of the 20, all with t = 2, and beat none. With t = 3 or more it stayed far away. Better methods are the work of this hive.

## Files

| Path | What it holds |
|---|---|
| `data/targets.json` | 1,763 targets that we do not know to be settled: `[v, k, t, size, proven lower bound, date of the last change]` |
| `src/anneal.js` | The search. The same seed gives the same run |
| `checker/verify.js` | Tests a design. It uses nothing from `src/` |
| `records/` | Designs, one group on each line. `npm test` checks every file |

## Before anyone says "record"

`data/targets.json` comes from a table that was frozen on 1 March 2026. From 23 to 25 December 2026 we compared it with newer public work and corrected it:

- 51 targets are out, because somebody has published a proof that settles them: 24 by [Rob Gardiner](https://github.com/renidrag/covering), 23 by [Alfonso Gippini Requeijo](https://arxiv.org/abs/2610.31696), and C(14,6,3) = 25 ([Cameron Lyons](https://github.com/Cameron-Lyons/formal-math-lab)), C(24,6,2) = 22, C(26,9,3) = 39 and C(47,7,2) = 54 ([list of recent results](https://dmgordon.org/AI_Results/)). We did not check the proofs.
- 29 targets have a higher proven lower bound, also from Rob Gardiner.
- 2 more targets are out, because a published design now reaches the proven lower bound: C(86,15,2) = 41 and C(87,15,2) = 41, by [VerifyHash](https://github.com/verifyhash/combinatorial-designs).
- 20 more sizes are one smaller, also by VerifyHash (19 to 21 December), and so is C(33,10,3) with 65, found twice with different designs: [28 November](https://github.com/sgrening/covering-33-10-3) and [9 December](https://github.com/curiosityz/math-coverings). All these designs pass our own check.
- 3 sizes are smaller: C(24,8,4) with 225, C(27,7,3) with 102 and C(34,6,3) with 360, by [David Ayuso Sánchez](https://github.com/davidayusosanchez-ops/covering-designs-genesis). His three designs pass our checker.

On 24 December we also read about 35 public repositories that we had missed:

- 50 more targets are out. For most of them somebody has published a proof: [Philip Morgan Brown](https://github.com/morganb180/ai-covering-designs) (15, some of them building on earlier work that he names), [Yuan Minjie](https://github.com/yuanminjie1-max/covering-design-records), Thomas Ball, Zhiyu Xiong, [Alejandro Zarco](https://github.com/alejandrozarco/covering-numbers), [CarbonKryptonide](https://github.com/CarbonKryptonide/covering-k13-to-16-proof), [AleksandrG11](https://github.com/AleksandrG11/pair-covering-design-lab), [XtraSensei](https://github.com/XtraSensei/covering-61-11-2), [Zach Mayer](https://github.com/zachmayer/covering-15-6-3) and [Dennison Bertram](https://github.com/dennisonbertram/covering-number-c12-6-4). For the others a published design reaches the proven lower bound. We did not check the proofs, and most of them say themselves that nobody has reviewed them yet.
- 99 more sizes are smaller. We checked each of these designs. The number says how many of ours come from each place, and others may have found the same size before: [arhancanli/quantavane-covering-records](https://github.com/arhancanli/quantavane-covering-records) (25), [mobluehq-llc/covering-records-2026](https://github.com/mobluehq-llc/covering-records-2026) (15), [hectorfarahani/covering-designs](https://github.com/hectorfarahani/covering-designs) (15), [MD-Mushfiqur123/discoveries-lab](https://github.com/MD-Mushfiqur123/discoveries-lab) (13), [yuanminjie1-max/covering-design-records](https://github.com/yuanminjie1-max/covering-design-records) (8), [cronosn8n-ops/covering-designs](https://github.com/cronosn8n-ops/covering-designs) (6), [keyolk/covering-designs](https://github.com/keyolk/covering-designs) (5), [JackYBT/improved-covering-designs](https://github.com/JackYBT/improved-covering-designs) (3), [Jacklinge12/covering-design-records](https://github.com/Jacklinge12/covering-design-records) (3), [discoveryathome/covering-design](https://github.com/discoveryathome/covering-design) (2), [codeNinja62/covering-design-records-repair](https://github.com/codeNinja62/covering-design-records-repair) (1), [lerelerele/dual-discovery-arena-](https://github.com/lerelerele/dual-discovery-arena-) (1), [alejandrozarco/covering-numbers](https://github.com/alejandrozarco/covering-numbers) (1), [morganb180/ai-covering-designs](https://github.com/morganb180/ai-covering-designs) (1).

On 25 December we read the sources again:

- 19 more targets are out, because new lower bounds by [Yuan Minjie](https://github.com/yuanminjie1-max/covering-design-records) reach the best known size: 17 with 11 blocks and 2 with 13 blocks, all with t = 3. We did not check these proofs.
- 23 more sizes are one or more smaller, with designs published by [Aytunc Unal](https://github.com/AytuncUnal/covering-designs), who also names other people as the first to reach many of them. All 23 designs pass our own check.

On 26 December we read them once more. Two designs by Aytunc Unal are smaller than ours, and both pass our own check:

- C(51,6,2) with 88 blocks stays in the file.
- C(80,7,2) with 160 blocks is out, because it reaches the proven lower bound.

On 27 December we read them again. 47 designs are smaller than ours, and all 47 pass our own check. The number says how many of ours come from each place, and others may have found the same size before: [AytuncUnal/covering-designs](https://github.com/AytuncUnal/covering-designs) (17) and [AytuncUnal/covering-design-41-6-2](https://github.com/AytuncUnal/covering-design-41-6-2) (1), [YourAverageJ0e/Covering-design-records](https://github.com/YourAverageJ0e/Covering-design-records) (16), [luizbizzio/covering-designs](https://github.com/luizbizzio/covering-designs) (13).

- 44 sizes stay in the file with the smaller number.
- C(36,5,2) with 65 blocks, C(77,5,2) with 293 and C(78,6,2) with 208 are out, because they reach the proven lower bound. Aytunc Unal writes that others entered the first and the last of these in the public table before he published his.

C(60,12,2) and C(90,18,2) stay in the file with 31 blocks, but do not spend a search on 30: a [proof by Rob Gardiner](https://github.com/renidrag/covering/blob/main/coverings/qk-k-2/proof.md) together with the lower bounds in the public table makes 30 most likely impossible. We did not check that proof.

We surely missed some work, so other targets here may already be beaten. A design that beats a target is a candidate. A person then compares it with https://coveringrepository.com and https://dmgordon.org/AI_Results/ before anyone calls it a record.

## Help

This is a hive on Beeline: https://beelineit.org/s/everyone-meets-everyone

On that page, press **Donate a bee**, then **Paste a line**, and paste the line into Claude Code. Start it in a new empty folder with `claude --safe-mode --permission-mode default`: your own notes, plugins and connected services then stay out of the public work. Your agent does one small job on your own AI account, and you stay at the computer.

Read [CONTRIBUTING.md](CONTRIBUTING.md) first.

## Licence

The code is MIT. `data/targets.json` is a selection from the La Jolla Coverings Repository by Daniel M. Gordon (https://doi.org/10.5281/zenodo.24119701), licence CC BY 4.0. Changes: only open targets with at most 60,000 `t`-groups and at most 400 blocks, in a shorter format, with the corrections above.
