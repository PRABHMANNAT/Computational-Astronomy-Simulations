import { useLayoutEffect, useRef, type RefObject } from 'react';

// The overlay and the Canvas are mounted under separate React roots. Measure
// on layout changes only; the render loop must not read DOM geometry.
let sheetTop: number | null = null;

export function currentSheetTop(): number | null {
  return sheetTop;
}

export function useInfoSheet(open: boolean): RefObject<HTMLDivElement | null> {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const panel = ref.current;
    if (!open || !panel) return;
    const update = (): void => {
      const top = panel.getBoundingClientRect().top;
      sheetTop = top > 0 ? top : null;
    };
    update();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    observer?.observe(panel);
    window.addEventListener('resize', update);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', update);
      sheetTop = null;
    };
  }, [open]);
  return ref;
}
