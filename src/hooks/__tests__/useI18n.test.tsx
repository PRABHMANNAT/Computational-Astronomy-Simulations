import { act, renderHook } from '@testing-library/react';

import { LOCALE_STORAGE_KEY } from '@/i18n';
import { useLocaleInit, useT } from '@/hooks/useI18n';
import { useSimulationStore } from '@/store';

function setUrl(search: string, pathname = '/'): void {
  window.history.replaceState({}, '', `${pathname}${search}`);
}

afterEach(() => {
  useSimulationStore.setState({ locale: useSimulationStore.getInitialState().locale });
  window.localStorage.clear();
  document.documentElement.lang = 'zh-CN';
  setUrl('');
});

describe('useT', () => {
  it('按当前 locale 查找，locale 变更后返回新语言文案', () => {
    useSimulationStore.setState({ locale: 'zh' });
    const { result } = renderHook(() => useT());
    expect(result.current('contactBadge.title')).toBe('商业合作');
    act(() => {
      useSimulationStore.getState().setLocale('en');
    });
    expect(result.current('contactBadge.title')).toBe('Commercial Partnership');
  });
});


describe('useLocaleInit', () => {
  it.each([
    ['/', '', null],
    ['/', '?lang=en', 'zh'],
    ['/', '?lang=de', 'fr'],
    ['/', '', 'en'],
    ['/en', '', null],
    ['/en', '', 'zh'],
    ['/en', '?lang=zh', null],
  ] as const)('starts in English on %s%s with stored locale %s', (path, search, stored) => {
    setUrl(search, path);
    if (stored) window.localStorage.setItem(LOCALE_STORAGE_KEY, stored);
    const lang = document.documentElement.lang;
    renderHook(() => useLocaleInit());
    expect(useSimulationStore.getState().locale).toBe('en');
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe(stored);
    expect(document.documentElement.lang).toBe(lang);
  });

  it('resets a previous session on mount and preserves later manual switches', () => {
    useSimulationStore.getState().setLocale('zh');
    const { rerender } = renderHook(() => useLocaleInit());
    expect(useSimulationStore.getState().locale).toBe('en');
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    act(() => useSimulationStore.getState().setLocale('zh'));
    rerender();
    expect(useSimulationStore.getState().locale).toBe('zh');
    expect(document.documentElement.lang).toBe('zh-CN');
  });
});
