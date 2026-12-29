import type { Locale } from '@/types';
import { flattenMessages, interpolate, type DotKeys } from './index';
import { unlockEn } from './unlockEn';
import { unlockZh } from './unlockZh';

// Only legacy redemption components import this dictionary at runtime.
export type UnlockMessageKey = DotKeys<typeof unlockZh>;
const messages = {
  en: flattenMessages(unlockEn),
  zh: flattenMessages(unlockZh),
};

export function unlockText(
  locale: Locale,
  key: UnlockMessageKey,
  params?: Readonly<Record<string, string | number>>,
): string {
  const message = messages[locale][key] ?? messages.zh[key] ?? key;
  return params ? interpolate(message, params) : message;
}
