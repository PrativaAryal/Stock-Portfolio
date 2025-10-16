import { describe, it, expect, beforeEach } from 'vitest';
import { usePortfolioStore } from './portfolioStore';

describe('Portfolio Store', () => {
  beforeEach(() => {
    // Clear the store before each test
    usePortfolioStore.setState({ stocks: [] });
  });

  it('should add a stock to the portfolio', () => {
    const { addStock, stocks } = usePortfolioStore.getState();
    
    const newStock = {
      ticker: 'AAPL',
      companyName: 'Apple Inc.',
      quantity: 10,
      purchasePrice: 150,
      currentPrice: 175,
      dateOfPurchase: '2024-01-01',
    };

    addStock(newStock);
    
    const updatedStocks = usePortfolioStore.getState().stocks;
    expect(updatedStocks).toHaveLength(1);
    expect(updatedStocks[0].ticker).toBe('AAPL');
    expect(updatedStocks[0].companyName).toBe('Apple Inc.');
  });

  it('should delete a stock from the portfolio', () => {
    const { addStock, deleteStock } = usePortfolioStore.getState();
    
    addStock({
      ticker: 'GOOGL',
      companyName: 'Google',
      quantity: 5,
      purchasePrice: 100,
      currentPrice: 120,
      dateOfPurchase: '2024-01-01',
    });

    const stockId = usePortfolioStore.getState().stocks[0].id;
    deleteStock(stockId);
    
    const updatedStocks = usePortfolioStore.getState().stocks;
    expect(updatedStocks).toHaveLength(0);
  });

  it('should update a stock in the portfolio', () => {
    const { addStock, updateStock } = usePortfolioStore.getState();
    
    addStock({
      ticker: 'TSLA',
      companyName: 'Tesla',
      quantity: 3,
      purchasePrice: 200,
      currentPrice: 250,
      dateOfPurchase: '2024-01-01',
    });

    const stockId = usePortfolioStore.getState().stocks[0].id;
    updateStock(stockId, { currentPrice: 300 });
    
    const updatedStocks = usePortfolioStore.getState().stocks;
    expect(updatedStocks[0].currentPrice).toBe(300);
  });

  it('should handle multiple stocks', () => {
    const { addStock } = usePortfolioStore.getState();
    
    addStock({
      ticker: 'AAPL',
      companyName: 'Apple',
      quantity: 10,
      purchasePrice: 150,
      currentPrice: 175,
      dateOfPurchase: '2024-01-01',
    });
    
    addStock({
      ticker: 'GOOGL',
      companyName: 'Google',
      quantity: 5,
      purchasePrice: 100,
      currentPrice: 120,
      dateOfPurchase: '2024-01-02',
    });

    const stocks = usePortfolioStore.getState().stocks;
    expect(stocks).toHaveLength(2);
  });
});