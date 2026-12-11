'use client';

import type { JSX } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useLocale, useT } from '@/hooks/useI18n';
import { useSimulationStore } from '@/store';
import {
  previewEntryForBody,
  registeredPreviewIds,
  PREVIEW_REGISTRY,
} from '@/utils/devPreview';
import {
  LAB_PAGE_PATH,
  observatoryBodyPath,
} from '@/utils/lab';

/** 场景 chunk 加载提示（meteor-shower 页同范式） */
function SceneLoading(): JSX.Element {
  const tr = useT();
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-black">
      <p className="animate-pulse rounded-lg bg-black/60 px-4 py-2 text-sm text-gray-300">
        {tr('lab.loadingScene')}
      </p>
    </div>
  );
}

const ObservatoryHarness = dynamic(
  () => import('@/components/Lab/ObservatoryHarness').then((m) => m.ObservatoryHarness),
  { ssr: false, loading: () => <SceneLoading /> },
);

/** Observatory gallery and individual detail scenes. */
function ObservatoryGallery({ unknownBodyId }: { unknownBodyId: string | null }): JSX.Element {
  const tr = useT();
  const locale = useLocale();
  const setLocale = useSimulationStore((s) => s.setLocale);

  return (
    <main className="hud-scroll fixed inset-0 overflow-y-auto bg-space-dark pb-[calc(2.5rem+env(safe-area-inset-bottom))] pl-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))] pt-[max(2.5rem,env(safe-area-inset-top))] text-gray-200">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(30,52,96,0.4),rgba(10,10,20,0)_65%)]"
      />

      <div className="relative mx-auto max-w-4xl touch-manipulation">
        {/* 顶部：返回实验室 + 语言切换（/lab 首页同款布局） */}
        <div className="flex items-center justify-between text-xs">
          <Link
            href={LAB_PAGE_PATH}
            className="text-space-accent hover:underline max-md:-my-3 max-md:inline-flex max-md:min-h-11 max-md:items-center"
          >
            ← {tr('lab.backToLab')}
          </Link>
          <div
            role="group"
            aria-label="Language"
            className="flex overflow-hidden rounded border border-white/15 text-[10px] leading-none"
          >
            <button
              type="button"
              onClick={() => setLocale('zh')}
              aria-pressed={locale === 'zh'}
              className={`px-1.5 py-1 max-md:px-4 max-md:py-3.5 max-md:text-xs ${
                locale === 'zh' ? 'bg-space-accent text-black' : 'text-gray-400 hover:text-white'
              }`}
            >
              zh
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={`px-1.5 py-1 max-md:px-4 max-md:py-3.5 max-md:text-xs ${
                locale === 'en' ? 'bg-space-accent text-black' : 'text-gray-400 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>
        </div>

        <header className="mt-8 text-center">
          <h1 className="text-3xl font-semibold text-space-accent">🔭 {tr('lab.observatoryTitle')}</h1>
          <p className="mt-2 text-sm text-gray-400">{tr('lab.observatoryDescription')}</p>
        </header>

        {/* 未注册 ?body 直达提示 */}
        {unknownBodyId !== null && (
          <p className="mt-4 text-center text-xs text-amber-400">
            {tr('lab.observatoryUnknownBody')}：{unknownBodyId}
          </p>
        )}

        {/* 观察对象卡片（devPreview 注册表驱动，注册序渲染） */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          <h2 className="sr-only">{tr('lab.observatoryPickBody')}</h2>
          {registeredPreviewIds().map((id) => {
            const entry = PREVIEW_REGISTRY.get(id)!;
            return (
              <article
                key={id}
                className="flex flex-col rounded-xl border border-white/10 bg-space-panel p-4 backdrop-blur"
              >
                <h3 className="text-sm font-medium text-sky-300">
                  {entry.titleKey ? tr(entry.titleKey) : entry.title}
                </h3>
                {/* 数据来源署名（豁免惯例：保持原文，不入 i18n 字典） */}
                {entry.dataSource && (
                  <p className="mt-2 line-clamp-3 text-[10px] leading-4 text-gray-600">
                    {tr('lab.dataSourceLabel')}：{entry.dataSource}
                  </p>
                )}
                <Link
                  href={observatoryBodyPath(id)}
                  className="mt-auto inline-flex min-h-11 items-center justify-center self-start rounded bg-space-accent/90 px-4 pt-0.5 text-xs text-black transition-colors hover:bg-space-accent"
                >
                  {tr('lab.observatoryEnter')} →
                </Link>
              </article>
            );
          })}
        </section>

        <footer className="mt-12 pb-6 text-center text-xs text-gray-500">
          <Link
            href={LAB_PAGE_PATH}
            className="text-space-accent hover:underline max-md:inline-flex max-md:min-h-11 max-md:items-center max-md:px-2"
          >
            {tr('lab.backToLab')}
          </Link>
        </footer>
      </div>
    </main>
  );
}

export interface ObservatoryLabProps {
  /** URL ?body=<id>（null = 画廊） */
  bodyId: string | null;
}

export function ObservatoryLab({ bodyId }: ObservatoryLabProps): JSX.Element {
  const entry = previewEntryForBody(bodyId);
  if (entry) {
    return <ObservatoryHarness entry={entry} />;
  }
  return <ObservatoryGallery unknownBodyId={bodyId} />;
}

export default ObservatoryLab;
