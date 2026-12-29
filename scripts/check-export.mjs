import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

function files(dir) {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name));
}

// Run against the export itself. Catch an accidental copy to the wrong
// directory, a mismatched hash or a missing derivative before deployment.
const published = files('out/immutable');
const paths = new Set();
for (const file of published) {
  const [version, ...parts] = relative('out/immutable', file).split(/[\\/]/);
  const digest = createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 20);
  assert.equal(version, digest, file);
  paths.add(parts.join('/'));
}

let bytes = 0;
for (const file of files('public/textures')) {
  const key = relative('public', file).replaceAll('\\', '/');
  assert.ok(paths.has(key), 'Missing versioned texture: ' + key);
  if (!/^textures\/2k_.*\.jpg$/.test(key)) continue;
  const preview = key.replace('textures/', 'textures/overview/').replace('.jpg', '.webp');
  assert.ok(paths.has(preview), 'Missing preview: ' + preview);
  bytes += statSync(join('public', preview)).size;
}
for (const key of ['models/iss.glb', 'data/star-params.json', 'data/galaxy-catalog.bin']) {
  assert.ok(paths.has(key), 'Missing asset: ' + key);
}
assert.ok(bytes > 0 && bytes <= 128 * 1024, 'Overview texture budget exceeded or empty');
const sprite = files('out/_next/static/media').find((file) => file.includes('cosmic-controls.'));
assert.ok(sprite && statSync(sprite).size <= 24 * 1024, 'Control sprite missing or oversized');
console.log(`Checked ${published.length} assets. Overview maps total ${bytes} bytes.`);
