import type { Texture } from 'three';
import { useBitmapTexture } from '@/hooks/useBitmapTexture';
import { assetUrl } from '@/utils/assetUrl';
import type { SurfaceLevel } from '@/utils/textureDemand';

// The full map might already have been loaded in a previous scene. Keep the
// previous overview during upgrades so neither success nor failure flashes
// a procedural fallback. The alpha ring has no reduced counterpart.
export function useSurfaceTexture(
  url: string | null,
  priority: number,
  level: SurfaceLevel,
): Texture | null {
  const full = useBitmapTexture(url, priority, level === 'full');
  const file = url?.split('/').pop();
  const small = file?.endsWith('.jpg')
    ? assetUrl('/textures/overview/' + file.slice(0, -4) + '.webp')
    : null;
  const preview = useBitmapTexture(small, priority + 4, level === 'overview' && !full);
  return full ?? preview;
}
