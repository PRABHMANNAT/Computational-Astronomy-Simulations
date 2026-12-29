import { LOCALE_STORAGE_KEY } from '@/i18n';
import { useSimulationStore } from '@/store';

afterEach(() => {
  useSimulationStore.setState({ locale: useSimulationStore.getInitialState().locale });
  window.localStorage.clear();
  document.documentElement.lang = 'zh-CN';
});

describe('locale 状态（B2）', () => {
  it('starts in English', () => {
    expect(useSimulationStore.getInitialState().locale).toBe('en');
  });

  it('setLocale 更新状态并持久化 + 同步 <html lang>', () => {
    useSimulationStore.setState({ locale: 'zh' });
    useSimulationStore.getState().setLocale('en');
    expect(useSimulationStore.getState().locale).toBe('en');
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('en');
    expect(document.documentElement.lang).toBe('en');
  });

  it('切回 zh：<html lang> 恢复 zh-CN、存值覆写为 zh', () => {
    useSimulationStore.getState().setLocale('en');
    useSimulationStore.getState().setLocale('zh');
    expect(useSimulationStore.getState().locale).toBe('zh');
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('zh');
    expect(document.documentElement.lang).toBe('zh-CN');
  });
});
