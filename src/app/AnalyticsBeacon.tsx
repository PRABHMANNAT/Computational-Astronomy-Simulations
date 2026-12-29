'use client';

import Script from 'next/script';
import { useSyncExternalStore, type JSX } from 'react';

// A hostname change requires a new document. No subscription is needed.
const subscribe = () => () => {};
const clientHostname = () => window.location.hostname;
const serverHostname = () => '';

interface BeaconProps {
  hostname: string;
  token: string;
}

export function AnalyticsBeacon({ hostname, token }: BeaconProps): JSX.Element | null {
  const currentHost = useSyncExternalStore(subscribe, clientHostname, serverHostname);
  if (!currentHost || currentHost !== hostname) return null;

  return (
    <Script
      src="https://static.cloudflareinsights.com/beacon.min.js"
      strategy="afterInteractive"
      data-cf-beacon={JSON.stringify({ token })}
    />
  );
}
