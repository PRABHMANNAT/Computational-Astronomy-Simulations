"use client";

import type { JSX } from "react";
import { useEffect } from "react";
import { useT } from "@/hooks/useI18n";
import { useSimulationStore } from "@/store";

/** 锁定提示自动收起时限（毫秒；口径沿用 G 键引导 toast 的 12 秒） */
export const LOCKED_HINT_AUTO_DISMISS_MS = 12_000;

export function LockedHintCard(): JSX.Element | null {
  const tr = useT();
  const isCompact = useSimulationStore((s) => s.isCompact);
  const lockedHint = useSimulationStore((s) => s.lockedHint);
  const dismissLockedHint = useSimulationStore((s) => s.dismissLockedHint);

  useEffect(() => {
    if (lockedHint === null) return undefined;
    const timer = setTimeout(dismissLockedHint, LOCKED_HINT_AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
  }, [lockedHint, dismissLockedHint]);

  if (lockedHint === null) return null;

  const body = lockedHint.context === "quota"
    ? "Today's free demos are used up. Come back tomorrow."
    : "This view is not available in the free experience.";

  return (
    /* 独立定位：底部居中（避让顶部事件通知列与底部巡游控件） */
    <div
      className={`absolute left-1/2 z-20 w-[calc(100vw-2rem)] max-w-96 -translate-x-1/2 ${
        isCompact
          ? "bottom-[calc(env(safe-area-inset-bottom)+5.5rem)]"
          : "bottom-40"
      }`}
    >
      <div className="rounded-lg border border-white/15 bg-space-panel p-3 text-xs backdrop-blur max-md:text-sm">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-gray-100 max-md:text-base">
            Unavailable
          </p>
          <button
            type="button"
            onClick={dismissLockedHint}
            className="text-gray-400 hover:text-white max-md:-my-2.5 max-md:-mx-1.5 max-md:flex max-md:h-11 max-md:w-11 max-md:shrink-0 max-md:items-center max-md:justify-center"
            aria-label={tr("unlock.lockedCloseAria")}
          >
            ✕
          </button>
        </div>
        <p className="mt-1 text-gray-200">{body}</p>
      </div>
    </div>
  );
}
