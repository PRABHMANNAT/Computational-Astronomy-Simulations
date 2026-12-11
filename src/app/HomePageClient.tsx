'use client';


import type { JSX } from 'react';
import dynamic from 'next/dynamic';
import { CosmicLoadingScreen } from '@/components/UI/CosmicLoadingScreen';
import { useLocaleInit } from '@/hooks/useI18n';

/**
 * 场景加载占位（i18n）：store 为模块级全局，Canvas 挂载前即可
 * 初始化 locale（?lang= > localStorage > 路由默认：`/en` → en，其余 zh）
 * 并按语言显示加载文案。`/` 与 `/en` 两页共用本组件（H 迭代 H2）。
 */
function SceneLoading(): JSX.Element {
  useLocaleInit();
  return <CosmicLoadingScreen />;
}

// 3D 场景仅客户端渲染（Three.js 依赖 WebGL）
const SolarSystemApp = dynamic(() => import('@/components/Scene/SolarSystemApp'), {
  ssr: false,
  loading: () => <SceneLoading />,
});

export default function HomePage(): JSX.Element {
  return <SolarSystemApp />;
}
