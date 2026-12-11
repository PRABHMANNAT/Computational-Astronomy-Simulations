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

it('gives long catalog facts a readable full-width layout', () => {
  useSimulationStore.setState({ locale: 'en', selectedBodyId: 'heliopause', isCompact: false });
  const { container } = render(<BodyInfoPanel cycleLine={null} />);
  const longFacts = container.querySelectorAll('.profile-fact-long');
  expect(longFacts.length).toBeGreaterThan(0);
  expect(Array.from(longFacts).every((fact) => (fact.querySelector('dd')?.textContent?.length ?? 0) > 48)).toBe(true);
});
