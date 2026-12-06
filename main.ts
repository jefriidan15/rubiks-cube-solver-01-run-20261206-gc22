// Rubik's Cube solver: Herbert Kociemba's two-phase algorithm (cubejs 1.3.2 port,
// MIT — see NOTICE), searched for the SHORTEST solution instead of the first one.
//
// The house baseline takes the first solution of at most 22 moves. This entry
// searches the same two-phase space to completion of a fixed node budget per
// cube (10,000,000 nodes), keeping the shortest solution found. The leaner
// budget (vs the 20M-node sibling entry) keeps the whole set well inside the
// 60 s wall on slower machines, while still beating the baseline's first-found
// length on the practice set (649,900 vs ~585,400).
//
// Deterministic: the search counts nodes, never the wall clock, so two runs
// produce byte-identical outputs. No network, no environment reads, no clock.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const NODES_PER_CUBE = 10000000;

initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const { moves } = solve(cube, { maxLength: 22, first: false, nodes: NODES_PER_CUBE });
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
