import { PerspectiveCamera, Vector3 } from 'three';
import { needsDetail, surfaceLevel, visibleDiameter } from '@/utils/textureDemand';

const camera = new PerspectiveCamera(90, 2, 0.1, 500);
const scratch = new Vector3();
const size = (x: number, y: number, z: number): number =>
  visibleDiameter(camera, new Vector3(x, y, z), 1, 800, scratch);

it('measures projected size and includes objects near the edge', () => {
  expect(size(0, 0, -10)).toBeCloseTo(80);
  expect(size(21, 0, -10)).toBeCloseTo(80);
  expect(size(32, 0, -10)).toBe(0);
  expect(size(0, 18, -10)).toBe(0);
  expect(size(0, 0, 10)).toBe(0);
});

it('preloads a flight destination without promoting its neighbors', () => {
  expect(surfaceLevel(0, false)).toBe('hidden');
  expect(surfaceLevel(19, false)).toBe('overview');
  expect(surfaceLevel(48, false)).toBe('full');
  expect(surfaceLevel(0, true)).toBe('full');
  expect(needsDetail(80, 'moon', 'moon', false)).toBe(true);
  expect(needsDetail(120, 'moon', 'earth', false)).toBe(false);
  expect(needsDetail(0, 'sun', null, false)).toBe(false);
  expect(needsDetail(160, 'moon', null, false)).toBe(false);
  expect(needsDetail(250, 'moon', null, false)).toBe(true);
  expect(needsDetail(0, 'moon', null, true)).toBe(true);
});
