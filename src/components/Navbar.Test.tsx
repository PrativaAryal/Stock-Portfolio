/**
 * @vitest-environment happy-dom
 */

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Navbar from './Navbar';

describe('Navbar Component', () => {
  it('renders navbar with title', () => {
    render(<Navbar />);
    expect(screen.getByText('📈 Stock Portfolio')).toBeInTheDocument();
  });

  it('has correct background color', () => {
    const { container } = render(<Navbar />);
    const nav = container.querySelector('nav');
    expect(nav).toHaveStyle({ background: '#1976d2' });
  });
});