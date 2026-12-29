import { en, zh, flattenMessages } from '@/i18n';
import { unlockEn } from '../unlockEn';
import { unlockZh } from '../unlockZh';
import { unlockText, type UnlockMessageKey } from '../unlock';

it('leaves the accessible notice label in the viewer and isolates the payment catalog', () => {
  for (const dict of [en, zh]) {
    expect(Object.keys(dict.unlock)).toEqual(['lockedCloseAria']);
    expect(dict.unlock.lockedCloseAria).toBeTruthy();
  }
});

it('resolves every payment key in both languages with the same set of keys', () => {
  const english = flattenMessages(unlockEn);
  const chinese = flattenMessages(unlockZh);
  expect(Object.keys(english).sort()).toEqual(Object.keys(chinese).sort());
  for (const key of Object.keys(english) as UnlockMessageKey[]) {
    expect(unlockText('en', key)).toBe(english[key]);
    expect(unlockText('zh', key)).toBe(chinese[key]);
    expect(english[key].trim()).not.toBe('');
    expect(chinese[key].trim()).not.toBe('');
  }
});

it('interpolates supplied fields while preserving unknown placeholders', () => {
  const template = unlockText('en', 'unlock.mailTplBody');
  expect(template).toContain('{email}');
  expect(unlockText('en', 'unlock.mailTplBody', {})).toBe(template);
  expect(unlockText('en', 'unlock.mailTplBody', { email: 'test@example.com' }))
    .toBe(template.replaceAll('{email}', 'test@example.com'));
});
