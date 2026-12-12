// Funniest One-Line Excuse for Being Late.
// Cat, spiteful bus, keys starting a new life in the couch.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const line =
  "Sorry I'm late: the cat sat on my clean shirt, the bus left early out of spite, and my keys chose today to start a new life inside the couch.";

writeFileSync(outDir + '/entry.txt', line);

// Three culprits, the keys get the best exit line.
