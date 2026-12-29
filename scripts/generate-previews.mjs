// Rebuild small, committed derivatives only when the source artwork changes.
import { mkdir, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = new URL('../public/textures/', import.meta.url);
await mkdir(new URL('overview/', root), { recursive: true });
for (const name of (await readdir(root)).sort()) {
  if (!name.startsWith('2k_') || !name.endsWith('.jpg')) continue;
  // Average in linear light, matching the renderer's sRGB mipmaps.
  await sharp(fileURLToPath(new URL(name, root)))
    .gamma()
    .resize(256, 128, { fit: 'fill' })
    .webp({ quality: 90, effort: 6 })
    .toFile(fileURLToPath(new URL('overview/' + name.slice(0, -4) + '.webp', root)));
}

// Six columns, two rows, displayed at up to 30 CSS px per cell.
await sharp(fileURLToPath(new URL('../public/icons/cosmic-controls.png', import.meta.url)))
  .resize(540, 180)
  .webp({ quality: 95, effort: 6 })
  .toFile(fileURLToPath(new URL('../src/app/cosmic-controls.webp', import.meta.url)));
