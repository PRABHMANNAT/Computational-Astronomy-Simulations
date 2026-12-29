import { assetUrl } from '@/utils/assetUrl';

const versions = { '/data/stars.bin': 'a123' };

it('versions published URLs exactly once', () => {
  const url = assetUrl('/data/stars.bin', versions);
  expect(url).toBe('/immutable/a123/data/stars.bin');
  expect(assetUrl(url, versions)).toBe(url);
});

it.each(['https://example.org/stars.bin', '/missing', 'constructor', '/data/stars.bin?v=1'])(
  'leaves unmapped locations intact: %s',
  (path) => expect(assetUrl(path, versions)).toBe(path),
);
