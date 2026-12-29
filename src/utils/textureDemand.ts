import type { Camera, Vector3 } from 'three';

// Compare projected diameter with the number of texels across the visible
// hemisphere. Use the render buffer (physical pixels), including device DPR.
export function visibleDiameter(
  camera: Camera,
  center: Vector3,
  radius: number,
  bufferHeight: number,
  scratch: Vector3,
): number {
  const view = scratch.copy(center).applyMatrix4(camera.matrixWorldInverse);
  const depth = -view.z;
  if (depth <= 0) return 0;
  const projection = camera.projectionMatrix;
  const scale = radius / Math.max(depth - radius, 0.001);
  const ndc = view.applyMatrix4(projection);
  // Allow a small margin so a pan starts loading just before the limb enters.
  if (
    Math.abs(ndc.x) > 1.12 + scale * projection.elements[0] ||
    Math.abs(ndc.y) > 1.12 + scale * projection.elements[5]
  ) return 0;
  return radius * projection.elements[5] * bufferHeight / depth;
}

export type SurfaceLevel = 'hidden' | 'overview' | 'full';

export function surfaceLevel(px: number, destination: boolean): SurfaceLevel {
  if (destination || px >= 48) return 'full';
  return px > 0 ? 'overview' : 'hidden';
}

// Distance and device gates still apply. Never evict a close-up just because
// it briefly left the viewport or the observer started panning.
export function needsDetail(
  px: number,
  bodyId: string,
  destination: string | null,
  active: boolean,
): boolean {
  return active || (px > 0 && (destination === bodyId || (destination === null && px >= 220)));
}
