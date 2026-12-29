import { Group, Mesh } from 'three';
import { waitFor } from '@testing-library/react';

const loadAsync = jest.fn();
const mockCreateLoader = jest.fn(() => ({ loadAsync }));
jest.mock('../satelliteLoader', () => ({
  createSatelliteLoader: () => mockCreateLoader(),
}));

async function freshManager() {
  jest.resetModules();
  loadAsync.mockReset();
  mockCreateLoader.mockClear();
  const { getSatelliteModelManager } = await import('../modelManager');
  return getSatelliteModelManager();
}

it('does not load a decoder or models on a cache lookup', async () => {
  const manager = await freshManager();
  expect(manager.scene('iss')).toBeNull();
  expect(manager.status('iss')).toBeNull();
  expect(mockCreateLoader).not.toHaveBeenCalled();
  expect(loadAsync).not.toHaveBeenCalled();
});

it('shares a warm decoder and coalesces concurrent requests for the same model', async () => {
  const manager = await freshManager();
  const scene = new Group();
  loadAsync.mockResolvedValue({ scene });
  manager.preload();
  manager.preload();
  await waitFor(() => expect(mockCreateLoader).toHaveBeenCalledTimes(1));
  expect(loadAsync).not.toHaveBeenCalled();
  const ready = jest.fn();
  manager.subscribe('iss', ready);
  expect(manager.request('iss')).toBe('loading');
  manager.request('iss');
  manager.request('hubble');
  await waitFor(() => expect(manager.status('hubble')).toBe('ready'));
  expect(manager.scene('iss')).toBe(scene);
  expect(mockCreateLoader).toHaveBeenCalledTimes(1);
  expect(loadAsync).toHaveBeenCalledTimes(2);
  expect(ready).toHaveBeenCalledTimes(1);
});

it('does not start a transfer if the user moves away during the import', async () => {
  const manager = await freshManager();
  manager.request('iss');
  manager.release('iss');
  await waitFor(() => expect(mockCreateLoader).toHaveBeenCalledTimes(1));
  expect(manager.status('iss')).toBeNull();
  expect(loadAsync).not.toHaveBeenCalled();
});

it('disposes stale results without overwriting a newer request', async () => {
  const manager = await freshManager();
  const old = new Mesh();
  const dispose = jest.spyOn(old.geometry, 'dispose');
  let finish!: () => void;
  loadAsync.mockImplementationOnce(() => new Promise((resolve) => {
    finish = () => resolve({ scene: old });
  }));
  manager.request('iss');
  await waitFor(() => expect(loadAsync).toHaveBeenCalled());
  manager.release('iss');
  const current = new Group();
  loadAsync.mockResolvedValue({ scene: current });
  manager.request('iss');
  await waitFor(() => expect(manager.scene('iss')).toBe(current));
  finish();
  await waitFor(() => expect(dispose).toHaveBeenCalledTimes(1));
  expect(manager.scene('iss')).toBe(current);
});

it('recovers from decoder initialization and model download failures on revisit', async () => {
  const manager = await freshManager();
  mockCreateLoader.mockImplementationOnce(() => { throw new Error('decoder unavailable'); });
  manager.request('iss');
  await waitFor(() => expect(manager.status('iss')).toBe('failed'));
  expect(loadAsync).not.toHaveBeenCalled();
  manager.release('iss');
  loadAsync.mockRejectedValueOnce(new Error('offline'));
  manager.request('iss');
  await waitFor(() => expect(manager.status('iss')).toBe('failed'));
  manager.release('iss');
  loadAsync.mockResolvedValue({ scene: new Group() });
  manager.request('iss');
  await waitFor(() => expect(manager.status('iss')).toBe('ready'));
  expect(mockCreateLoader).toHaveBeenCalledTimes(2);
});
