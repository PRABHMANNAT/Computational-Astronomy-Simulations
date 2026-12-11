import { fireEvent, render, screen } from '@testing-library/react';
import { ControlPanel } from '../ControlPanel';
import { BodyCycleSwitcher } from '../BodyCycleSwitcher';
import { BottomTabBar } from '../BottomTabBar';
import { LeftColumn } from '../LeftColumn';
import { useSimulationStore } from '@/store';

const initialState = useSimulationStore.getState();

afterEach(() => useSimulationStore.setState(initialState, true));

it('allows demos after an old quota has been exhausted', () => {
  useSimulationStore.setState({ locale: 'en', controlPanelCollapsed: false, isCompact: false, entitlement: null, demoRemainingToday: 0, remoteDemoFreeActive: false, viewLevel: 'L2', activeSolarFlare: null });
  for (let attempt = 0; attempt < 20; attempt += 1) {
    expect(useSimulationStore.getState().requestDemoEvent()).toBe(true);
  }
  render(<ControlPanel />);
  expect(screen.queryByText(/free demos left|free demos are used up/i)).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /show a solar flare/i }));
  expect(useSimulationStore.getState().activeSolarFlare).not.toBeNull();
});

it('allows galaxy and universe tours without an entitlement', () => {
  useSimulationStore.setState({ locale: 'en', isCompact: false, cycleScope: 'galaxy', entitlement: null, remoteTourFreeActive: false, lockedHint: null });
  const view = render(<BodyCycleSwitcher />);
  fireEvent.click(screen.getByRole('button', { name: /previous/i }));
  expect(useSimulationStore.getState().lockedHint).toBeNull();
  expect(useSimulationStore.getState().flyToBodyId).not.toBeNull();
  view.unmount();
  useSimulationStore.setState({ isCompact: true, cycleScope: 'universe' });
  render(<BottomTabBar />);
  expect(screen.getByRole('button', { name: /previous/i })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /support/i })).not.toBeInTheDocument();
});

it('does not render partnership or support controls', () => {
  useSimulationStore.setState({ locale: 'en', isCompact: false, controlPanelCollapsed: false });
  render(<LeftColumn />);
  expect(screen.queryByText(/partnership|fuel the voyage/i)).not.toBeInTheDocument();
});
it('keeps the sound and range controls functional', () => {
  useSimulationStore.setState({ locale: 'en', controlPanelCollapsed: false, isCompact: false, audioEnabled: false, audioVolume: 0.5, speedMultiplier: 1 });
  render(<ControlPanel />);
  fireEvent.click(screen.getByRole('button', { name: 'Turn sound on' }));
  expect(useSimulationStore.getState().audioEnabled).toBe(true);
  fireEvent.change(screen.getByRole('slider', { name: 'Volume' }), { target: { value: '0.3' } });
  expect(useSimulationStore.getState().audioVolume).toBeCloseTo(0.3);
  fireEvent.change(screen.getByRole('slider', { name: 'Simulation speed multiplier' }), { target: { value: '4' } });
  expect(useSimulationStore.getState().speedMultiplier).toBe(4);
});
it('toggles the galaxy reference frame with an accessible pressed state', () => {
  useSimulationStore.setState({ locale: 'en', controlPanelCollapsed: false, isCompact: false, viewLevel: 'L3', galacticFrameMode: 'follow' });
  render(<ControlPanel />);
  const button = screen.getByRole('button', { name: /fix on the galactic center/i });
  expect(button).toHaveAttribute('aria-pressed', 'false');
  fireEvent.click(button);
  expect(useSimulationStore.getState().galacticFrameMode).toBe('galactic-center');
  expect(screen.getByRole('button', { name: /galactic center fixed/i })).toHaveAttribute('aria-pressed', 'true');
});

