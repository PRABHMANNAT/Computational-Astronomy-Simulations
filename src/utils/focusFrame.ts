import { SUN, getPlanetById } from '@/data/planets';
import { getDwarfPlanetById } from '@/data/smallBodies';
import { bodyDisplayRadius } from '@/utils/scale';
import { dwarfDisplayRadius } from '@/utils/dwarfPlanets';
import { ringDisplayRadii } from '@/utils/satellites';

// Match rendered geometry without changing catalog radii or orbital units.
export function framingRadius(id: string, realScale: boolean): number {
  if (id === SUN.id) return bodyDisplayRadius(SUN.radiusKm, realScale);
  const planet = getPlanetById(id);
  if (planet?.ring) {
    const { innerRadiusKm, outerRadiusKm } = planet.ring;
    return ringDisplayRadii(planet.radiusKm, innerRadiusKm, outerRadiusKm, realScale).outerUnits;
  }
  if (planet) return bodyDisplayRadius(planet.radiusKm, realScale);
  const dwarf = getDwarfPlanetById(id);
  return dwarf ? dwarfDisplayRadius(dwarf.radiusKm, realScale) : 0;
}

export interface FrameBounds {
  available: number;
  offsetY: number;
}

export function focusBounds(width: number, height: number, sheetTop: number | null): FrameBounds {
  if (sheetTop === null) return { available: Math.min(width, height), offsetY: 0 };
  const top = 44;
  const bottom = Math.min(height, Math.max(top + 80, sheetTop));
  return {
    available: Math.min(width, bottom - top),
    offsetY: (height - bottom - top) / 2,
  };
}

// Perspective projection of a sphere uses its tangent, not the equatorial plane.
// Keep a margin for clouds and labels. Never zoom in past the authored distance.
export function fitDistance(
  distance: number,
  radius: number,
  fov: number,
  height: number,
  available: number,
): number {
  if (radius <= 0 || available <= 0 || height <= 0) return distance;
  const angle = Math.atan(0.83 * available / height * Math.tan(fov * Math.PI / 360));
  return Math.max(distance, radius / Math.sin(angle));
}
