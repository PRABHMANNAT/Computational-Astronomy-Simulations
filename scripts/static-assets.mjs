import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

// Preserve unversioned URLs for old pages, bookmarks and third-party embeds.
// Only these public media types belong in the browser's long-lived cache.
export function publishAssets(root) {
  const versions = {};
  for (const group of ['textures', 'models', 'data', 'images/gallery']) {
    const dir = join(root, group);
    const entries = readdirSync(dir, { recursive: true, withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile() || !/\.(jpg|webp|png|glb|json|bin)$/.test(entry.name)) continue;
      const file = join(entry.parentPath, entry.name);
      const url = '/' + relative(root, file).replaceAll('\\', '/');
      const buffer = readFileSync(file);
      const version = createHash('sha256').update(buffer).digest('hex').slice(0, 20);
      const target = join(root, 'immutable', version, url);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, buffer);
      versions[url] = version;
    }
  }
  // A deterministic manifest keeps bundle hashes stable across file systems.
  return Object.fromEntries(Object.keys(versions).sort().map((url) => [url, versions[url]]));
}
