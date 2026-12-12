// Entry for make.fun bounty u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab.
// Approach: one self-contained line/text, written verbatim to entry.txt;
// no external references, deterministic output (141 chars, max 200).
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "Sorry I'm late: the cat sat on my clean shirt, the bus left early out of spite, and my keys chose today to start a new life inside the couch.");

// Final text (141 characters) is the entry itself; wording kept
// tight so the joke/point lands in a single read.
