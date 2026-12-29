import { NoColorSpace, RepeatWrapping, SRGBColorSpace, type Texture } from 'three';

// Globe maps meet at ±180°. Filter across that meridian without wrapping
// over a pole, the ends of the ring strip, or a galaxy sprite's borders.
export function configureBitmap(texture: Texture, url: string, anisotropy: number): void {
  texture.colorSpace = url.includes('_normal') ? NoColorSpace : SRGBColorSpace;
  const globe = url.includes('/textures/') && !url.includes('_ring_');
  if (globe) texture.wrapS = RepeatWrapping;
  // Additional grazing-angle samples on high-tier close-ups only.
  texture.anisotropy =
    globe && url.includes('/4k_') && anisotropy >= 4 ? 8 : anisotropy;
}
