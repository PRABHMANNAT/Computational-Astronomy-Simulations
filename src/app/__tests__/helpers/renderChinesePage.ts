import { fireEvent, render, screen, type RenderResult } from '@testing-library/react';
import type { ReactElement } from 'react';

// Exercise the real language picker after the English-first mount. This also
// checks that page-level locale initialization doesn't override a later choice.
export function renderChinesePage(page: ReactElement): RenderResult {
  const result = render(page);
  fireEvent.click(screen.getByRole('button', { name: 'zh' }));
  return result;
}
