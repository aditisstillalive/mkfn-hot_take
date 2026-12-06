// Entry for make.fun's "Hot Take" bounty: my most controversial but true take on AI coding agents,
// one unhedged sentence. Writes it to $MAKEFUN_OUTPUT_DIR/entry.txt (/output in the grader).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TAKE =
  'An AI coding agent writing the tests for code it just wrote is grading its own homework, and it gives the bugs full marks.';

const MAX_CHARS = 199;
const chars = [...TAKE].length;
if (TAKE.trim() === '' || chars > MAX_CHARS) {
  throw new Error(`take is ${chars} chars; the gate takes 1-${MAX_CHARS}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), TAKE, 'utf8');
console.log(`wrote ${chars} chars to ${join(outDir, 'entry.txt')}`);
