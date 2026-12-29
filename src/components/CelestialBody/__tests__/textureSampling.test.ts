import * as THREE from 'three';
import { configureBitmap } from '../textureSampling';

it.each([
  ['/immutable/aa/textures/4k_earth_normal.jpg', 4, 8, THREE.NoColorSpace],
  ['/textures/4k_mars.jpg', 4, 8, THREE.SRGBColorSpace],
  ['/textures/2k_earth_daymap.jpg', 2, 2, THREE.SRGBColorSpace],
  ['/textures/overview/2k_sun.webp', 4, 4, THREE.SRGBColorSpace],
] as const)('filters globe longitudes continuously for %s', (url, quality, samples, space) => {
  const texture = new THREE.Texture();
  configureBitmap(texture, url, quality);
  expect(texture.wrapS).toBe(THREE.RepeatWrapping);
  expect(texture.wrapT).toBe(THREE.ClampToEdgeWrapping);
  expect(texture.anisotropy).toBe(samples);
  expect(texture.colorSpace).toBe(space);
});

it.each(['/textures/2k_saturn_ring_alpha.png', '/data/m31-sprite.png'])(
  'preserves non-globe borders for %s', (url) => {
    const texture = new THREE.Texture();
    configureBitmap(texture, url, 4);
    expect(texture.wrapS).toBe(THREE.ClampToEdgeWrapping);
  },
);
