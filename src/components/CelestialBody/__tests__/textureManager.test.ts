import * as THREE from 'three';
import { getTextureManager } from '../textureManager';

const manager = getTextureManager();
const url = '/textures/4k_earth_daymap.jpg';

afterEach(() => {
  manager.disposeAll();
  jest.restoreAllMocks();
});

it('deduplicates subscribers and refuses callbacks from an evicted request', () => {
  const load = jest.spyOn(THREE.TextureLoader.prototype, 'load')
    .mockImplementation(() => new THREE.Texture());
  manager.retainDetail('earth', [url]);
  manager.request(url, 1);
  manager.request(url, 0);
  expect(load).toHaveBeenCalledTimes(1);
  manager.releaseDetail('earth');
  manager.retainDetail('earth', [url]);
  manager.request(url, 0);
  const stale = new THREE.Texture();
  const dispose = jest.spyOn(stale, 'dispose');
  const fresh = new THREE.Texture();
  load.mock.calls[0][1]?.(stale);
  expect(dispose).toHaveBeenCalledTimes(1);
  load.mock.calls[0][3]?.(new Error('late failure'));
  expect(manager.getProgress().active).toBe(true);
  load.mock.calls[1][1]?.(fresh);
  expect(manager.get(url)).toBe(fresh);
  expect(manager.getProgress().active).toBe(false);
});

it('lets a failed download finish without blocking subsequent textures', () => {
  const load = jest.spyOn(THREE.TextureLoader.prototype, 'load')
    .mockImplementation(() => new THREE.Texture());
  manager.request(url, 0);
  load.mock.calls[0][3]?.(new Error('missing'));
  expect(manager.get(url)).toBeNull();
  expect(manager.getProgress().percent01).toBe(1);
});
