'use client';

import { assetUrl } from '@/utils/assetUrl';
import type { JSX } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { CosmicLoadingScreen } from '@/components/UI/CosmicLoadingScreen';
import { useT } from '@/hooks/useI18n';
import observedImages from '@/data/gallery-image-credits.json';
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
  return <CosmicLoadingScreen />;
}

const ObservatoryHarness = dynamic(
  () => import('@/components/Lab/ObservatoryHarness').then((m) => m.ObservatoryHarness),
  { ssr: false, loading: () => <SceneLoading /> },
);

/** Observatory gallery and individual detail scenes. */
function ObservatoryGallery({ unknownBodyId }: { unknownBodyId: string | null }): JSX.Element {
  const tr = useT();
  const images: Readonly<Record<string, { file: string; label: string; credit: string; source: string; title: string }>> = observedImages;

  return (
    <main className="lab-page hud-scroll fixed inset-0 overflow-y-auto bg-space-dark pb-[calc(2.5rem+env(safe-area-inset-bottom))] pl-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))] pt-[max(2.5rem,env(safe-area-inset-top))] text-gray-200">
      <div className="relative mx-auto max-w-6xl touch-manipulation">
        {/* 顶部：返回实验室 + 语言切换（/lab 首页同款布局） */}
        <div className="flex items-center justify-between text-xs">
          <Link
            href={LAB_PAGE_PATH}
            className="lab-back"
          >
            ← {tr('lab.backToLab')}
          </Link>

        </div>

        <header className="lab-header mt-12">
          <p className="lab-eyebrow">COSMIC ATLAS</p>
          <h1>{tr('lab.observatoryTitle')}</h1>
          <p className="mt-2 text-sm text-gray-400">{tr('lab.observatoryDescription')}</p>
        </header>

        {/* 未注册 ?body 直达提示 */}
        {unknownBodyId !== null && (
          <p className="mt-4 text-center text-xs text-amber-400">
            {tr('lab.observatoryUnknownBody')}：{unknownBodyId}
          </p>
        )}

        {/* 观察对象卡片（devPreview 注册表驱动，注册序渲染） */}
        <section className="observatory-grid mt-8">
          <h2 className="sr-only">{tr('lab.observatoryPickBody')}</h2>
          {registeredPreviewIds().map((id) => {
            const entry = PREVIEW_REGISTRY.get(id)!;
            const image = images[id];
            return (
              <article
                key={id}
                className="lab-card flex flex-col"
              >
                <div className="lab-card-media">
                  <img src={assetUrl(image?.file ?? `/images/gallery/target/${id}.webp`)} alt="" loading="lazy" />
                  <span>{id === 'm87' ? 'HOST GALAXY' : image?.label ?? 'ILLUSTRATION'}</span>
                </div>
                <h3 className="text-base font-semibold text-white">
                  {entry.titleKey ? tr(entry.titleKey) : entry.title}
                </h3>
                {image && (
                  <a className="gallery-credit" href={image.source} target="_blank" rel="noopener noreferrer" title={image.title}>
                    Image: {image.credit} ↗
                  </a>
                )}
                <Link
                  href={observatoryBodyPath(id)}
                  className="lab-open mt-4 self-start"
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
            className="lab-back"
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
