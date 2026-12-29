// Run with node --test scripts/check-static-assets.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { publishAssets } from './static-assets.mjs';

test('version only changed files, preserve source URLs, ignore unrelated files', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'atlas-assets-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const dir of ['models', 'textures/overview', 'data', 'images/gallery']) {
    mkdirSync(join(root, dir), { recursive: true });
  }
  const map = '/textures/overview/earth.webp';
  const catalog = '/data/catalog.bin';
  writeFileSync(join(root, map), 'first');
  writeFileSync(join(root, catalog), 'fixed');
  writeFileSync(join(root, 'data', 'notes.md'), 'not published');
  const before = publishAssets(root);
  assert.deepEqual(Object.keys(before).sort(), [catalog, map]);
  assert.deepEqual(publishAssets(root), before);
  assert.equal(readFileSync(join(root, 'immutable', before[map], map), 'utf8'), 'first');
  writeFileSync(join(root, map), 'second');
  const after = publishAssets(root);
  assert.notEqual(after[map], before[map]);
  assert.equal(after[catalog], before[catalog]);
  assert.equal(readFileSync(join(root, map), 'utf8'), 'second');
});
