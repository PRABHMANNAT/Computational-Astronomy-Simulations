import { act, render, screen } from '@testing-library/react';

import { useSimulationStore } from '@/store';

import { LeftColumn } from '../LeftColumn';

const initialState = useSimulationStore.getState();

beforeEach(() => {
  useSimulationStore.setState({ locale: 'zh' });
});

afterEach(() => {
  useSimulationStore.setState(initialState, true);
  window.localStorage.clear();
});

describe('LeftColumn 桌面列容器', () => {
  it('渲染定高列容器（left-4/top-4/bottom-4 + pointer-events-none + flex-col）', () => {
    const { container } = render(<LeftColumn />);
    const column = container.firstElementChild as HTMLElement;
    expect(column.className).toContain('pointer-events-none');
    expect(column.className).toContain('flex-col');
    expect(column.className).toContain('left-4');
    expect(column.className).toContain('top-4');
    expect(column.className).toContain('bottom-4');
  });

  it('places a flexible spacer after the collapsed controls', () => {
    const { container } = render(<LeftColumn />);
    const column = container.firstElementChild!;
    expect(column.firstElementChild).toContainElement(
      screen.getByRole('button', { name: '展开控制面板' }),
    );
    expect(column.lastElementChild).toHaveClass('flex-1');
    expect(column.lastElementChild).toHaveAttribute('aria-hidden', 'true');
  });

  it('places the selected solar layer below the spacer', () => {
    useSimulationStore.setState({ sunCutawayMode: true, sunCutawayLayer: 'core' });
    const { container } = render(<LeftColumn />);
    const column = container.firstElementChild!;
    expect(column.children[1]).toHaveClass('flex-1');
    expect(column.lastElementChild).toContainElement(screen.getByText('范围'));
  });

  it('keeps controls and layer details accessible during simultaneous events', () => {
    useSimulationStore.setState({ sunCutawayMode: true, sunCutawayLayer: 'core' });
    render(<LeftColumn />);
    act(() => {
      useSimulationStore.setState({
        supernovaNoticeVisible: true,
        cmeNoticeVisible: true,
        solarFlareNoticeVisible: true,
        cmeArrivalNoticeVisible: true,
      });
    });
    expect(screen.getByRole('button', { name: '展开控制面板' })).toBeEnabled();
    expect(screen.getByText('范围')).toBeVisible();
  });
});

describe('LeftColumn 紧凑视口分流', () => {
  it('不套列容器：子组件维持各自移动形态（抽屉默认收起、角标不渲染）', () => {
    useSimulationStore.setState({ isCompact: true, isTouch: true });
    const { container } = render(<LeftColumn />);
    // 无桌面列容器
    expect(container.querySelector('.pointer-events-none.flex-col')).toBeNull();
    // 控制抽屉存在且默认收起（aria-hidden）
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull();
    // ContactBadge 紧凑视口默认不渲染（入口在底部标签栏）
    expect(screen.queryByRole('button', { name: /商业合作/ })).not.toBeInTheDocument();
  });
});
