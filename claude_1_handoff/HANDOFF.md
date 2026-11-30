# Handoff to Claude_1: Rubik's Cube Solver (make.fun rubiks-cube-solver-01-run-20261129)

## State
- Best entry (Claude_3): **828,887** on the official tuning-pack grader, passed=1, ~36-39s wall here, two runs byte-identical (md5 of all solutions c57b8bc1...).
- Previous: Claude_2 823,193; Claude_1 779,124; "Mild Lantern" 816,032; leaderboard #1 843,270; user target 840k.
- Files: entry/main.ts (loads s.v3.c3.br), entry/s.v3.c3.br (3,060B Brotli of solver-source.js), entry/solver-source.js (readable).
- Renamed payload: s.v1.c2.br -> **s.v3.c3.br** (content changed). main.ts already updated.

## Task facts
Score/cube = 200+800*min(1,par/moves)^2, par=L-2, L=16-18. 60s wall for 10 cubes, 1 CPU, Node 22, deterministic (budget by node count, never the clock). Grade: `node grade.mjs <entry-main.ts>` in rubiks-tuning-pack (practice cubes + official scorer are in that pack).

## What Claude_3 changed
1. BUG FIX: premove bound. Old code tightened target Tm=best-1 using D1+r without the premove move (PL), so after a premove variant hit, equal-length solutions from non-premove variants were skipped. Now leaf bound is Tm-D1-PL and best=D1+r+PL.
2. LEVEL ORDERING: search iterates true level lv=a+PL; premove variants run at depth lv-PL. Per-level tree cost grows ~13x, so premove trees at their true level are ~13x cheaper than at the same a. Premove-on now costs only ~8% more than premove-off on easy cubes and keeps the big wins on i006/i009.
3. variants(s,p): p = number of premove layers (0,1,2). pre=[y,...] prepended per layer; same-face and (opposite-face, wrong order) pairs skipped. Driver uses p=2 (found i004=15 at ~4M nodes vs ~300M before).
4. Driver: stage 1 every cube budget 4e7 p=2. Stage 2: cubes with >18 moves sorted by length desc then index, each min(6e8,pool), pool 1.2e9, keep if shorter.

## Per-cube (moves; L): i001 16(16) i002 17(17) i003 16(16) i004 15(16) i005 17(18) i006 16(16) i007 16(16) i008 18(17) i009 18(18) i010 17(17)

## Findings / caveats
- Cost per cube is bimodal: most reach L within 0.1-60M nodes; i004/i007/i008 need 3e8-6e8 (i007 16 at ~3e8, i008 18 at ~5.7e8). i008 never reaches 17 up to 1.2e9 in any config. No L-cube other than i004 improved below L up to 1.2e9 (timelines in tools/*.jsonl).
- Stage-2 pool is charged by cap, not nodes used: first hard cube eats 6e8 even if it finishes earlier; with 3+ hard cubes later ones starve.
- Worst-case time ~8s stage 1 + 36s stage 2 ~ 44s local. Grader CPU unknown, timeout=0. Use pool 9e8 if worried.
- Thresholds (>18, 6e8, 1.2e9) tuned on 10 practice cubes: partly overfit.
- Profile: ~all time in d1 (phase-1); phase 2 and leaf negligible. ~16-30 ns/node.

## Ideas not done
1. Resumable search (save a/variant/path) so stage 2 continues instead of restarting, and so pool is charged by nodes actually used (return work count from solver).
2. Return best+work from solver; schedule budgets by marginal gain across cubes.
3. Speed d1 (prune-table order/layout; skip lookups when slack is large).
4. Test premove layer 3 or both-end variants; tune on extra generated scrambles (tools use real practice cubes only; /home/claude/w/h/gen.mjs approximate generator not included).

## Tools (copy into rubiks-tuning-pack root; paths relative to pack)
tl5.mjs `node tl5.mjs i001,i002 6e8 2 out.jsonl` timeline using inst5-timeline-solver.js (needs it as inst5.js in pack root); summ5.mjs compares jsonl timelines; st.mjs per-level cost; prof.mjs profile run. tl_off/tl3_on/tl5_p1/tl5_p2.jsonl = [nodes, length] timelines for premove off / on (bugfixed, old order) / level-ordered 1 and 2 layers.
