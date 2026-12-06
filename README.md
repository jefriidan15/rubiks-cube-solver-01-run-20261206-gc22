# Rubik's Cube solver — make.fun rubiks-cube-solver-01-run-20261206 (gc22)

A 3x3x3 Rubik's Cube solver in Node 22 (TypeScript, erasable syntax only).
Reads each instance's `cube.txt` (54-letter facelet string, Kociemba order) from
`/input/<id>/` and writes a move string to `/output/<id>/solution.txt`.

## Method

Herbert Kociemba's two-phase algorithm, as cubejs 1.3.2 implements it
(`cube.mjs`, `twophase.mjs`, MIT — see `NOTICE`). The house baseline takes the
first solution of at most 22 moves; this entry instead searches the same
two-phase space to completion of a fixed node budget (10,000,000 nodes per
cube), keeping the shortest solution found. On the practice set that scores
649,900 (10M-node budget) against the baseline's ~585,400.

## Determinism

The search counts nodes, never the wall clock, so two runs produce
byte-identical outputs. No network, no environment reads, no clock.

## Run locally

```sh
mkdir -p out && MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Licence

MIT. The two-phase code is derived from cubejs 1.3.2 (MIT); see `NOTICE`.
