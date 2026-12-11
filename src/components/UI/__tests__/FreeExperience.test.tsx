import { render, screen } from '@testing-library/react';
import { ControlPanel } from '../ControlPanel';
import { BodyCycleSwitcher } from '../BodyCycleSwitcher';
import { BottomTabBar } from '../BottomTabBar';
import { LockedHintCard } from '../hud/LockedHintCard';
import { useSimulationStore } from '@/store';

const initialState = useSimulationStore.getState();

afterEach(() => useSimulationStore.setState(initialState, true));

it('shows free demos without an unlock-plan link', () => {
  useSimulationStore.setState({ locale: 'en', controlPanelCollapsed: false, isCompact: false, entitlement: null, demoRemainingToday: 5, remoteDemoFreeActive: false, viewLevel: 'L2' });
  render(<ControlPanel />);
  expect(screen.getByText(/5 free demos left today/i)).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /unlock/i })).not.toBeInTheDocument();
});

it('hides demo actions after the free quota is exhausted', () => {
  useSimulationStore.setState({ locale: 'en', controlPanelCollapsed: false, isCompact: false, entitlement: null, demoRemainingToday: 0, remoteDemoFreeActive: false, viewLevel: 'L2' });
  render(<ControlPanel />);
  expect(screen.getByText(/free demos are used up/i)).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /trigger solar flare/i })).not.toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /unlock/i })).not.toBeInTheDocument();
});

it('hides restricted tour actions on desktop and mobile', () => {
  useSimulationStore.setState({ locale: 'en', isCompact: false, cycleScope: 'galaxy', entitlement: null, remoteTourFreeActive: false });
  const view = render(<BodyCycleSwitcher />);
  expect(screen.queryByRole('button', { name: /previous/i })).not.toBeInTheDocument();
  view.unmount();
  useSimulationStore.setState({ isCompact: true });
  render(<BottomTabBar />);
  expect(screen.queryByRole('button', { name: /previous/i })).not.toBeInTheDocument();
});

it('explains unavailable views without an upgrade link', () => {
  useSimulationStore.setState({ locale: 'en', lockedHint: { context: 'detail', bodyId: 'mars' } });
  render(<LockedHintCard />);
  expect(screen.getByText(/not available in the free experience/i)).toBeInTheDocument();
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
});
