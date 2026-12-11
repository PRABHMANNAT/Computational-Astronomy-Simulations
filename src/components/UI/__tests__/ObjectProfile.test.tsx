import { render, screen } from '@testing-library/react';
import { BodyInfoPanel } from '../hud/BodyInfoPanel';
import { useSimulationStore } from '@/store';
const initial = useSimulationStore.getState();
afterEach(() => useSimulationStore.setState(initial, true));
it('shows a catalog profile and repository imagery for Earth', () => {
  useSimulationStore.setState({ locale: 'en', selectedBodyId: 'earth', isCompact: false });
  render(<BodyInfoPanel cycleLine={null} />);
  expect(screen.getByText('At a glance')).toBeInTheDocument();
  expect(screen.getByRole('img', { name: 'Earth surface or survey map' })).toBeInTheDocument();
  expect(screen.getByText('6,371 km')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Explore on Wikipedia/i })).toHaveAttribute('href', 'https://en.wikipedia.org/w/index.php?search=Earth&go=Go');
});
