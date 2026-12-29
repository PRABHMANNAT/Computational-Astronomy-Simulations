import { render } from '@testing-library/react';
import { currentSheetTop, useInfoSheet } from '@/hooks/useInfoSheet';

function Panel({ open }: { open: boolean }): React.JSX.Element {
  return <div ref={useInfoSheet(open)} />;
}

it('tracks the top of the visible sheet and releases the measurement when closed', () => {
  const view = render(<Panel open={false} />);
  const panel = view.container.firstElementChild!;
  jest.spyOn(panel, 'getBoundingClientRect').mockReturnValue({ top: 342 } as DOMRect);
  view.rerender(<Panel open />);
  expect(currentSheetTop()).toBe(342);
  view.rerender(<Panel open={false} />);
  expect(currentSheetTop()).toBeNull();
  view.unmount();
});
