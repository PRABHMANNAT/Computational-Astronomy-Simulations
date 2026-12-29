import { fitDistance, focusBounds, framingRadius } from '@/utils/focusFrame';
import { bodyDisplayRadius } from '@/utils/scale';
import { getPlanetById } from '@/data/planets';

it('keeps the original desktop composition and scientific scale', () => {
  expect(focusBounds(1366, 768, null)).toEqual({ available: 768, offsetY: 0 });
  const radius = framingRadius('earth', false);
  expect(fitDistance(6 * radius, radius, 50, 768, 768)).toBe(6 * radius);
  expect(framingRadius('earth', true)).toBe(bodyDisplayRadius(getPlanetById('earth')!.radiusKm, true));
  expect(framingRadius('sun', false)).toBeGreaterThan(radius);
  expect(framingRadius('ceres', false)).toBeGreaterThan(0);
  expect(framingRadius('m31', false)).toBe(0);
});

it('fits Saturn including its outer rings above a 375px phone sheet', () => {
  const bounds = focusBounds(375, 812, 342);
  expect(bounds).toEqual({ available: 298, offsetY: 213 });
  const radius = framingRadius('saturn', false);
  expect(radius).toBeGreaterThan(bodyDisplayRadius(getPlanetById('saturn')!.radiusKm, false));
  const distance = fitDistance(9, radius, 50, 812, bounds.available);
  const px = Math.tan(Math.asin(radius / distance)) * 812 / Math.tan(25 * Math.PI / 180);
  expect(px).toBeCloseTo(298 * 0.83);
});

it.each([[0, 400, 200], [1, 0, 200], [1, 400, 0]])('keeps valid distance while layout settles', (radius, h, size) => {
  expect(fitDistance(10, radius, 50, h, size)).toBe(10);
});
