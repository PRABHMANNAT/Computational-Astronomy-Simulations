import { act, renderHook } from '@testing-library/react';
import * as THREE from 'three';
import { useDetailLayer } from '../useDetailLayer';
import { useSimulationStore } from '@/store';
import type { DetailLayerSpec } from '@/utils/detailLayer';

let frame: ((state: { camera: THREE.Camera }, delta: number) => void) | undefined;
jest.mock('@react-three/fiber', () => ({
  useFrame: (callback: typeof frame) => { frame = callback; },
}));

it('activates a formerly restricted detail layer without an entitlement', () => {
  const previous = useSimulationStore.getState();
  useSimulationStore.setState({ entitlement: null, followBodyId: 'm31', lockedHint: null });
  const spec: DetailLayerSpec = {
    bodyId: 'm31', kind: 'particles', enterDistanceUnits: 10,
    exitDistanceUnits: 15, budget: { gpuBytesEstimate: 128 },
  };
  const { result, unmount } = renderHook(() => useDetailLayer(spec, { getDistanceUnits: () => 1 }));
  act(() => frame?.({ camera: new THREE.PerspectiveCamera() }, 0.2));
  expect(result.current.active).toBe(true);
  expect(useSimulationStore.getState().lockedHint).toBeNull();
  unmount();
  useSimulationStore.setState(previous, true);
});
