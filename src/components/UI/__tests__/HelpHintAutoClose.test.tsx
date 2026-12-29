import { act, fireEvent, render, screen } from '@testing-library/react';
import { useSimulationStore } from '@/store';
import { HELP_HINT_AUTO_CLOSE_MS, HelpHint } from '../HelpHint';

const initialState = useSimulationStore.getInitialState();

beforeEach(() => {
  jest.useFakeTimers();
  useSimulationStore.setState({ locale: 'zh' });
});

afterEach(() => {
  jest.useRealTimers();
  useSimulationStore.setState(initialState, true);
});

function openGuide() {
  fireEvent.click(screen.getByRole('button', { name: '重新打开操作引导' }));
  return screen.getByRole('button', { name: '关闭引导' });
}

function waitPastTimeout() {
  act(() => {
    jest.advanceTimersByTime(HELP_HINT_AUTO_CLOSE_MS * 2);
  });
}

describe('On-demand controls guide', () => {
  it('starts with just the help button', () => {
    render(<HelpHint />);
    expect(screen.getByRole('button', { name: '重新打开操作引导' })).toHaveTextContent('?');
    expect(screen.queryByText(/拖动旋转/)).toBeNull();
  });

  it('stays closed when idle', () => {
    render(<HelpHint />);
    waitPastTimeout();
    expect(screen.queryByRole('button', { name: '关闭引导' })).toBeNull();
    expect(screen.getByRole('button', { name: '重新打开操作引导' })).toBeVisible();
  });

  it('opens controls and shortcuts together', () => {
    render(<HelpHint />);
    openGuide();
    expect(screen.getByText(/拖动旋转 · 滚轮缩放 · 右键平移/)).toBeVisible();
    expect(screen.getByText(/H 隐藏/)).toBeVisible();
  });

  it('keeps the scientific notes collapsed until requested', () => {
    render(<HelpHint />);
    openGuide();
    const summary = screen.getByText('科学性与艺术化说明');
    const notes = screen.getByText(/恒星闪烁仅行星视角呈现/);
    expect(notes).not.toBeVisible();
    fireEvent.click(summary);
    expect(notes).toBeVisible();
  });

  it('keeps a manually opened guide on screen beyond the timeout', () => {
    render(<HelpHint />);
    const close = openGuide();
    waitPastTimeout();
    expect(close).toBeVisible();
  });

  it('does not start an auto-close timer when the pointer leaves', () => {
    render(<HelpHint />);
    const close = openGuide();
    fireEvent.mouseEnter(close);
    waitPastTimeout();
    fireEvent.mouseLeave(close);
    waitPastTimeout();
    expect(close).toBeVisible();
  });

  it('restores the opener after dismissal and supports reopening', () => {
    render(<HelpHint />);
    fireEvent.click(openGuide());
    waitPastTimeout();
    expect(screen.queryByText(/拖动旋转/)).toBeNull();
    expect(openGuide()).toBeVisible();
  });
});
