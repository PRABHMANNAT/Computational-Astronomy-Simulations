// Run locally with libjpeg-turbo's jpegtran on PATH. Builds use committed files.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const write = process.argv.includes('--write');
const root = 'public/textures';
let savings = 0;
let changed = 0;

function decode(input) {
  return sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
}

for (const file of readdirSync(root).filter((name) => name.endsWith('.jpg'))) {
  const path = join(root, file);
  const input = readFileSync(path);
  let best = input;
  // Repack the existing JPEG coefficients without requantizing the image.
  for (const flags of [[], ['-progressive']]) {
    const candidate = execFileSync('jpegtran', ['-copy', 'all', '-optimize', ...flags], {
      input,
      maxBuffer: 32 * 1024 * 1024,
      windowsHide: true,
    });
    if (candidate.length < best.length) best = candidate;
  }
  if (best === input) continue;
  const original = await decode(input);
  const result = await decode(best);
  assert.equal(result.info.width, original.info.width, file);
  assert.equal(result.info.height, original.info.height, file);
  assert(result.data.equals(original.data), 'Decoded pixels differ for ' + file);
  if (write) writeFileSync(path, best);
  changed++;
  savings += input.length - best.length;
  console.log(file, input.length, '->', best.length);
}

console.log(write ? 'Optimized' : 'Eligible', changed, 'files,', savings, 'bytes saved.');
