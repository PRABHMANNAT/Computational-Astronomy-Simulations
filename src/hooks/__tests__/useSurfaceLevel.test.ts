import { act, renderHook } from '@testing-library/react';
import { useSimulationStore } from '@/store';
import { useSurfaceLevel } from '../useSurfaceLevel';

afterEach(() => {
  jest.restoreAllMocks();
  useSimulationStore.setState({ flyToBodyId: null, followBodyId: null });
});

it('promotes a visible planet once and keeps its map on zoom out', () => {
  const { result } = renderHook(() => useSurfaceLevel('mars'));
  expect(result.current[0]).toBe('hidden');
  act(() => result.current[1](20));
  expect(result.current[0]).toBe('overview');
  const clock = jest.spyOn(performance, 'now').mockReturnValue(100);
  act(() => result.current[1](120));
  expect(result.current[0]).toBe('overview');
  clock.mockReturnValue(360);
  act(() => result.current[1](120));
  act(() => result.current[1](0));
  expect(result.current[0]).toBe('full');
});

it('requests full size at departure without waiting for a frame', () => {
  const { result } = renderHook(() => useSurfaceLevel('earth'));
  act(() => useSimulationStore.setState({ flyToBodyId: 'earth' }));
  expect(result.current[0]).toBe('full');
});
