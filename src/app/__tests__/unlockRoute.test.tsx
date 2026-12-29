import { render, screen } from '@testing-library/react';
import UnlockRoute from '../(zh)/unlock/page';

it('offers direct, free access to the simulation from legacy unlock links', () => {
  const { container } = render(<UnlockRoute />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Explore Cosmic Atlas');
  expect(screen.getByText(/free experience/)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Open the simulation' })).toHaveAttribute('href', '/en');
  expect(container.querySelector('form, input, button')).toBeNull();
});
