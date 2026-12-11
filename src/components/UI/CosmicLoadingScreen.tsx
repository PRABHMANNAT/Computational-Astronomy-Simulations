'use client';

import type { JSX } from 'react';
import { useT } from '@/hooks/useI18n';
import EtchedAccretion from '@/components/UI/etched-accretion';

/** Displayed only while a scene is actually loading. */
export function CosmicLoadingScreen(): JSX.Element {
  const tr = useT();

  return (
    <div className="cosmic-loading" role="status" aria-live="polite">
      <EtchedAccretion height="100%" preset="ash" interactive={false} renderScale={0.5} aria-label="">
        <div className="cosmic-loading-content">
          <p className="cosmic-loading-brand">{tr('loading.label')}</p>
          <div className="cosmic-loading-message">
            <div className="cosmic-loading-indicator" aria-hidden="true"><span /></div>
            <h1>{tr('loading.title')}</h1>
            <p>{tr('loading.detail')}</p>
          </div>
        </div>
      </EtchedAccretion>
    </div>
  );
}
