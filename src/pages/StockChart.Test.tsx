/**
 * @vitest-environment happy-dom
 */

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import StockChart from './StockChart';

describe('StockChart Component', () => {
  it('renders stock chart page', () => {
    render(<StockChart />);
    expect(screen.getByText('📈 Stock Performance')).toBeInTheDocument();
  });

  it('renders line chart heading', () => {
    render(<StockChart />);
    expect(screen.getByText('Price Trend (Line Chart)')).toBeInTheDocument();
  });

  it('renders bar chart heading', () => {
    render(<StockChart />);
    expect(screen.getByText('Trading Volume (Bar Chart)')).toBeInTheDocument();
  });
});