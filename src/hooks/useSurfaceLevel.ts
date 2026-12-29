import { useRef, useState } from 'react';
import { useSimulationStore } from '@/store';
import { surfaceLevel, type SurfaceLevel } from '@/utils/textureDemand';

// Base maps already stay in the shared texture manager. Keep the highest
// requested level until unmount instead of toggling subscriptions as we pan.
export function useSurfaceLevel(id: string): [SurfaceLevel, (pixels: number) => void] {
  const destination = useSimulationStore((s) => s.flyToBodyId === id || s.followBodyId === id);
  const [level, setLevel] = useState<SurfaceLevel>('hidden');
  const visibleSince = useRef<number | null>(null);
  const requested = useRef<SurfaceLevel>('hidden');
  function observe(pixels: number): void {
    if (requested.current === 'full') return;
    // A fly-by can cross several bodies in one or two frames. Start the
    // small map immediately and wait for a stable view before promoting it.
    let next = surfaceLevel(pixels, destination);
    if (next === 'full' && !destination) {
      const now = performance.now();
      visibleSince.current ??= now;
      if (now - visibleSince.current < 250) next = 'overview';
    } else {
      visibleSince.current = null;
    }
    if (next === 'hidden' || next === requested.current) return;
    requested.current = next;
    setLevel(next);
  }
  return [destination ? 'full' : level, observe];
}
