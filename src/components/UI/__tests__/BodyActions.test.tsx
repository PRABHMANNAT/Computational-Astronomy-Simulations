import { fireEvent, render, screen } from '@testing-library/react';
import { BodyInfoPanel } from '../hud/BodyInfoPanel';
import { useSimulationStore } from '@/store';

const initialState = useSimulationStore.getState();

afterEach(() => useSimulationStore.setState(initialState, true));

it('keeps object actions above the information card and updates following', () => {
  useSimulationStore.setState({ locale: 'en', isCompact: false, selectedBodyId: 'earth', followBodyId: null });
  const { container } = render(<BodyInfoPanel cycleLine={null} />);
  const actions = screen.getByRole('group', { name: 'Object actions' });
  const card = container.querySelector('.body-info-card');
  expect(actions.nextElementSibling).toBe(card);
  fireEvent.click(screen.getByRole('button', { name: 'Follow object' }));
  expect(useSimulationStore.getState().followBodyId).toBe('earth');
  fireEvent.click(screen.getByRole('button', { name: 'Stop following' }));
  expect(useSimulationStore.getState().followBodyId).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Fly to object' }));
  expect(useSimulationStore.getState().flyToBodyId).toBe('earth');
});
