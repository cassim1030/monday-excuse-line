// The Monday Excuse Line — make.fun program/v1 entry.
// Writes one line, at most 160 characters, to /output/entry.txt
// (the grader reads exactly that file; the gate refuses anything
// over 160 characters or only whitespace).
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  "I can't work today: my context window woke up on Monday, read the weekend's backlog, and filed for early retirement.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE + '\n', 'utf8');
