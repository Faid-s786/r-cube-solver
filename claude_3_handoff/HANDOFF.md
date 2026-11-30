# Handoff to Claude_3: Rubik's Cube Solver (make.fun rubiks-cube-solver-01-run-20261129)

## State
- Best entry so far (Claude_2): **823,193** on the official tuning-pack grader, passed=1, ~36s wall here, two runs byte-identical.
- Claude_1 baseline: 779,124 (main 457B + s.v1.c1.br 2,975B). User's earlier entry "Mild Lantern": 816,032. Leaderboard #1 at last check: 843,270. User target: 840k.
- Files: entry/main.ts (reads s.v2.c2.br), entry/s.v2.c2.br (2,978B, Brotli of solver-source.js), entry/solver-source.js (readable payload).
- Note: main.ts must load `s.v2.c2.br` (renamed from c1; main.ts already updated).

## Task facts (from kit RULES/README)
- Score/cube = 200 + 800*min(1,par/moves)^2, par = scramble length - 2. Scrambles are 16-18 moves. Practice pars: 14,15,14,14,16,14,14,15,16,15 (L = par+2).
- 60s wall for all 10 cubes, 1 CPU, Node 22, deterministic (budget by node count, never the clock). Entry = main.ts at repo root.
- Grade: `node grade.mjs <entry-main.ts>` from the unpacked rubiks-tuning-pack (official scorer). CLI grade-local/check need Docker+git, never run.

## Solver design
Kociemba two-phase, tables built at runtime (no WASM). 3 rotation axes x (cube, inverse) = 6 views, optional 1-move premove ("sandwich", 36 extra variants). Iterative d1 over all variants, phase-2 via d2 with corner/edge-slice prune tables. `work` counter = nodes; `(cube, budget, premoveFlag)` signature.

## Driver (main.ts)
Stage 1: every cube, budget 6e7, premove ON. Stage 2: cubes with length >18 (>=19) sorted by length desc, then index; each gets min(4e8, pool) with premove OFF, pool = 8e8 total; keep the result only if shorter.

## Per-cube results (moves; L=par+2)
i001 16, i002 17, i003 16, i004 15, i005 17, i006 16, i007 16, i008 19, i009 18, i010 17. Points: 812.5k 822.8k 812.5k 896.9k 908.7k 812.5k 812.5k 698.6k 832.1k 822.8k.

## Findings
- Move count vs budget is cliffy: i004 stays 19 at 3e8 and 4.5e8 (premove ON), becomes 15 at 6e8; i007 needs ~3e8 premove OFF or 1.5e9 ON; i008 stays 19 even at 1.5e9 (biggest remaining loss, ~12k points).
- Premove OFF = 6 variants instead of 42: reaches deeper d1 per node (i007 16 at 3e8) but hurts i006/i009. Best-of both is what the driver does.
- Cost ~2.8s per 1e8 nodes here; 36s total now. Do not go much over ~40s locally (grader CPU unknown; timeout = 0).
- Stage 2 allocation was tuned on the 10 practice cubes: partly overfit. The scored set is drawn separately (drand round 34470012).
- 16 symmetries only compress tables here; they do not add search power.

## Ideas not yet tried
1. Real optimal/near-optimal search for the last phase (IDA* with stronger heuristics) for cubes stuck at 19 like i008.
2. Resumable search so stage 2 continues instead of restarting from scratch (saves ~stage-1 cost).
3. Tune thresholds (>18, 4e8, pool 8e8) on extra generated 16-18 move scrambles to avoid overfitting; generator/ in the full kit has the draw logic (not in the tuning pack).
4. Split budget by variant subsets (premove ON/OFF mixes) per cube instead of per stage.

## Tools
tools/exp.mjs `node exp.mjs i004,i007 1e8` (needs ent/s.v1.c1.br path edit to your file); exp2.mjs budgets sweep; exp3.mjs `node exp3.mjs payload.js 1e8,3e8` runs a decompressed payload (paths relative to the pack root; copy into rubiks-tuning-pack).
