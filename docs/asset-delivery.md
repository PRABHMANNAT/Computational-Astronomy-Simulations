# Asset delivery

## Updating the maps

Keep the source maps and their credits in the repository. After replacing a 2K map or the control sheet, run `npm run assets:generate` and commit the changed WebP files alongside the source. The generator uses Sharp locally. Deployments use the committed derivatives.

The 256 × 128 overview maps come from the same 2K sources as the close-ups. A globe that covers at least 48 physical pixels for 250 ms can request its full base map. Flying to a destination bypasses the wait. Device capability, distance and visibility determine when the 4K layers load. The high-resolution sources and catalog radii stay unchanged.

## Lossless JPEG compression

Run `node scripts/optimize-textures.mjs` locally with libjpeg-turbo's `jpegtran` on the PATH. The script compares optimized and progressive encodings of the original JPEG coefficients and checks decoded RGBA equality with Sharp. Use `--write` to keep only smaller files that pass. It preserves metadata and leaves the overview WebPs untouched. Deployments use the committed files and need no JPEG tooling.

For a clean local comparison after changing maps, set aside the previously generated, ignored `public/immutable` directory before building. A fresh checkout generates only the current revisions. Count each downloaded file once when measuring transfer. The export contains both the original public paths and the hashed versions.

## Viewer loading checks

Open the overview in a fresh browser profile. No glTF loader or Meshopt decoder chunk should be requested until Earth is focused or a satellite model is needed. Fly to Earth, check the ISS, Hubble and geostationary models, then switch bodies before loading finishes and return. The loader should be shared and the models should still appear. The viewer keeps its lock notice accessibility label. Payment and redemption messages live in their own dictionaries imported by the legacy components.

## Building and verifying

1. Run `node --test scripts/check-static-assets.mjs` to verify cache invalidation.
2. Run `npm run build` from a clean checkout. The Next.js production configuration fingerprints public media and writes copies to the ignored `public/immutable/` directory. The export retains the original paths for existing links.
3. Run `node scripts/check-export.mjs` to check the exported bytes, map coverage and size budgets.
4. In the Network panel, confirm a versioned map has a one-year immutable browser lifetime. Keep the shorter policy for unversioned data. A new file revision must get a different URL.

## Cold-load comparison

The baseline was commit `5082760`. Each measurement used a fresh Chrome context, a local static export with gzip for text, and a 16-second observation window after DOM readiness. Desktop used 1366 × 768 and mobile used a touch-enabled 375 × 812 viewport. The values are sums of encoded resource body sizes with cache hits excluded. They exclude the navigation document and protocol overhead. Results vary with the camera path, device tier and visibility.

| Route | Viewport | Original bytes | Optimized bytes | Reduction |
| --- | --- | ---: | ---: | ---: |
| `/` | Desktop | 8,101,080 | 1,028,047 | 87.3% |
| `/?body=earth` | Desktop | 32,409,481 | 13,396,752 | 58.7% |
| `/?body=earth` | Mobile | 8,764,396 | 4,165,103 | 52.5% |
| `/?body=saturn` | Mobile | 8,101,080 | 1,213,509 | 85.0% |

To repeat the calculation in the browser console after each cold load, run the following snippet.

```js
performance.getEntriesByType('resource')
  .filter(entry => entry.transferSize > 0)
  .reduce((bytes, entry) => bytes + entry.encodedBodySize, 0)
```

For a visual check, fly to Saturn in portrait orientation, collapse and expand the information sheet, and rotate the viewport. Both ring edges should remain visible after the flight. Check Earth on a high-tier desktop for its day, night, cloud and normal maps. Repeat the visit with caching enabled and inspect the transferred bytes again.
