import { fireEvent, render, screen } from '@testing-library/react';

import { useSimulationStore } from '@/store';
import { FREE_DEMO_DAILY_LIMIT, localDateKey } from '@/utils/demoQuota';
import { UNLOCK_PAGE_PATH } from '@/utils/unlockPage';

import { ControlPanel } from '../ControlPanel';

const FLARE_BUTTON = /触发太阳耀斑演示/;

function resetState(): void {
  useSimulationStore.setState({
    locale: 'zh',
    viewLevel: 'L2',
    controlPanelCollapsed: false,
    immersiveMode: false,
    entitlement: null,
    entitlementRemainingDays: null,
    demoQuota: null,
    demoRemainingToday: FREE_DEMO_DAILY_LIMIT,
    lockedHint: null,
    activeSolarFlare: null,
    activeCme: null,
  });
}

function exhaustQuota(): void {
  useSimulationStore.setState({
    demoQuota: { dateKey: localDateKey(Date.now()), used: FREE_DEMO_DAILY_LIMIT },
    demoRemainingToday: 0,
  });
}

beforeEach(() => {
  resetState();
});

afterEach(() => {
  window.localStorage.clear();
});

describe('Free solar flare demonstrations', () => {
  it('keeps the action available after a legacy quota has been exhausted', () => {
    exhaustQuota();
    render(<ControlPanel />);
    const flare = screen.getByRole('button', { name: FLARE_BUTTON });
    expect(flare).toBeEnabled();
    expect(flare).toHaveTextContent('触发太阳耀斑演示（活动区随机）');
    expect(flare).not.toHaveAttribute('title');
  });

  it('starts a flare without changing old usage or raising a paywall', () => {
    exhaustQuota();
    const quota = useSimulationStore.getState().demoQuota;
    render(<ControlPanel />);
    fireEvent.click(screen.getByRole('button', { name: FLARE_BUTTON }));
    const state = useSimulationStore.getState();
    expect(state.activeSolarFlare).not.toBeNull();
    expect(state.demoQuota).toBe(quota);
    expect(state.lockedHint).toBeNull();
  });

  it('omits usage and upgrade prompts even with no remaining credits', () => {
    exhaustQuota();
    const { container } = render(<ControlPanel />);
    expect(screen.queryByText(/今日免费演示|查看解锁方案/)).toBeNull();
    expect(container.querySelector('a[href="' + UNLOCK_PAGE_PATH + '"]')).toBeNull();
  });

  it('blocks overlapping flares without charging for the first one', () => {
    render(<ControlPanel />);
    const flare = screen.getByRole('button', { name: FLARE_BUTTON });
    fireEvent.click(flare);
    const state = useSimulationStore.getState();
    expect(state.activeSolarFlare).not.toBeNull();
    expect(flare).toBeDisabled();
    fireEvent.click(flare);
    expect(useSimulationStore.getState().activeSolarFlare).toBe(state.activeSolarFlare);
    expect(state.demoQuota).toBeNull();
    expect(state.lockedHint).toBeNull();
  });

  it('有权益态回归：不显示配额行，按钮正常且不消耗配额', () => {
    useSimulationStore.setState({
      entitlement: { tier: 'week', expSec: Math.floor(Date.now() / 1000) + 86400 },
      entitlementRemainingDays: 1,
    });
    render(<ControlPanel />);
    expect(screen.queryByText(/今日免费演示/)).toBeNull();
    const flareBtn = screen.getByRole('button', { name: FLARE_BUTTON });
    expect(flareBtn).toBeEnabled();
    fireEvent.click(flareBtn);
    const state = useSimulationStore.getState();
    expect(state.activeSolarFlare).not.toBeNull();
    expect(state.demoQuota).toBeNull();
  });
});
