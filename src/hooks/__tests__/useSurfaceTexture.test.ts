import { act, renderHook } from '@testing-library/react';
import * as THREE from 'three';
import { getTextureManager } from '@/components/CelestialBody/textureManager';
import type { SurfaceLevel } from '@/utils/textureDemand';
import { useSurfaceTexture } from '../useSurfaceTexture';

afterEach(() => {
  getTextureManager().disposeAll();
  jest.restoreAllMocks();
});

it('keeps the preview visible until the full surface is ready', () => {
  const load = jest.spyOn(THREE.TextureLoader.prototype, 'load')
    .mockImplementation(() => new THREE.Texture());
  const full = '/textures/2k_mars.jpg';
  const preview = new THREE.Texture();
  const surface = new THREE.Texture();
  const { result, rerender, unmount } = renderHook(
    (level: SurfaceLevel) => useSurfaceTexture(full, 1, level),
    { initialProps: 'hidden' as SurfaceLevel },
  );
  expect(load).not.toHaveBeenCalled();
  rerender('overview');
  expect(load.mock.calls[0][0]).toBe('/textures/overview/2k_mars.webp');
  act(() => load.mock.calls[0][1]?.(preview));
  rerender('full');
  expect(result.current).toBe(preview);
  expect(load.mock.calls[1][0]).toBe(full);
  act(() => load.mock.calls[1][1]?.(surface));
  expect(result.current).toBe(surface);
  unmount();
});
