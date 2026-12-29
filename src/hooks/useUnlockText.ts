'use client';

import { useCallback } from 'react';
import { unlockText, type UnlockMessageKey } from '@/i18n/unlock';
import { useLocale } from './useI18n';

export function useUnlockText() {
  const locale = useLocale();
  return useCallback(
    (key: UnlockMessageKey, params?: Readonly<Record<string, string | number>>) =>
      unlockText(locale, key, params),
    [locale],
  );
}
