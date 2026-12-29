// The production build publishes one URL per unique file revision. Custom
// base URLs, development fixtures and legacy paths remain valid as-is.
const manifest: Readonly<Record<string, string>> = JSON.parse(
  process.env.NEXT_PUBLIC_ASSET_VERSIONS ?? '{}',
);

export function assetUrl(path: string, versions = manifest): string {
  const version = versions[path];
  return typeof version === 'string' ? `/immutable/${version}${path}` : path;
}
