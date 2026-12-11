import { render, screen } from '@testing-library/react';
import { CosmicLoadingScreen } from '../CosmicLoadingScreen';
import { useSimulationStore } from '@/store';

jest.mock('../etched-accretion', () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

it('announces that the simulation is loading', () => {
  useSimulationStore.setState({ locale: 'en' });
  render(<CosmicLoadingScreen />);
  expect(screen.getByRole('status')).toHaveTextContent('Preparing your universe');
  expect(screen.getByRole('status')).toHaveTextContent('Loading the simulation and celestial details');
});
