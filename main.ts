// makefun-bitcoin-price-call-20261205 entrypoint (Node 22, standard library only).
// The forecast is a fixed string decided at build time from market data
// checked on 4 Dec 2026 (see BUILD.md). This program writes it, byte for
// byte, to the grader's output directory. No network, no randomness, no
// clock: every run writes the same bytes. It reads the text back and fails
// if the written file differs, so a local run shows a gate problem before
// submission.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dst = join(outDir, 'entry.txt');

// BTC/USD $54,050 at 21:00 WIB (14:00 UTC), 5 Dec 2026. The quantum-scare
// crash ran $59,400→$50,730; daily RSI 19 is deeply oversold, so a
// short-covering bounce is due. A 38% retracement of the plunge gives
// $54,050, just under $54,759 resistance. Wrong if $51,176 support breaks.
const FORECAST =
  'BTC/USD $54,050 at 21:00 WIB (14:00 UTC), 5 Dec 2026. ' +
  'The quantum-scare crash ran $59,400\u2192$50,730; daily RSI 19 is deeply ' +
  'oversold, so a short-covering bounce is due. A 38% retracement of the ' +
  'plunge gives $54,050, just under $54,759 resistance. ' +
  'Wrong if $51,176 support breaks.';

mkdirSync(outDir, { recursive: true });
writeFileSync(dst, FORECAST, 'utf8');

// Read back what was written and prove it is the committed forecast: the
// grader runs this program twice and both runs must write the same bytes.
const written = readFileSync(dst, 'utf8');
if (written !== FORECAST) {
  console.error('error: written entry.txt does not match the forecast');
  process.exit(1);
}
const chars = [...written].length;
const bytes = Buffer.byteLength(written, 'utf8');
if (chars < 1 || chars > 280) {
  console.error(`error: entry.txt is ${chars} characters, outside the 1-280 gate`);
  process.exit(1);
}
console.log(`wrote entry.txt: ${chars} characters, ${bytes} bytes`);
