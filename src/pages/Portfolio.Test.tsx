/**
 * @vitest-environment happy-dom
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Portfolio from './Portfolio';
import { usePortfolioStore } from '../store/portfolioStore';

describe('Portfolio Component', () => {
  beforeEach(() => {
    usePortfolioStore.setState({ stocks: [] });
  });

  it('renders portfolio page with empty state', () => {
    render(<Portfolio />);
    expect(screen.getByText('💼 My Portfolio')).toBeInTheDocument();
    expect(screen.getByText(/No stocks in your portfolio yet/i)).toBeInTheDocument();
  });

  it('shows add stock button', () => {
    render(<Portfolio />);
    const addButton = screen.getByText('+ Add Stock');
    expect(addButton).toBeInTheDocument();
  });

  it('opens form when add stock button is clicked', () => {
    render(<Portfolio />);
    const addButton = screen.getByText('+ Add Stock');
    fireEvent.click(addButton);
    
    expect(screen.getByText('Add New Stock')).toBeInTheDocument();
    expect(screen.getByLabelText(/Ticker Symbol/i)).toBeInTheDocument();
  });

  it('displays stocks in table when stocks exist', () => {
    usePortfolioStore.getState().addStock({
      ticker: 'AAPL',
      companyName: 'Apple Inc.',
      quantity: 10,
      purchasePrice: 150,
      currentPrice: 175,
      dateOfPurchase: '2024-01-01',
    });

    render(<Portfolio />);
    
    expect(screen.getByText('AAPL')).toBeInTheDocument();
    expect(screen.getByText('Apple Inc.')).toBeInTheDocument();
  });

  it('calculates gain/loss correctly', () => {
    usePortfolioStore.getState().addStock({
      ticker: 'AAPL',
      companyName: 'Apple Inc.',
      quantity: 10,
      purchasePrice: 150,
      currentPrice: 175,
      dateOfPurchase: '2024-01-01',
    });

    render(<Portfolio />);
    
    expect(screen.getByText('+$250.00')).toBeInTheDocument();
  });
});