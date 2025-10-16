import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Stock = {
  id: string;
  ticker: string;
  companyName: string;
  quantity: number;
  purchasePrice: number;
  currentPrice: number;
  dateOfPurchase: string;
};

type PortfolioStore = {
  stocks: Stock[];
  addStock: (stock: Omit<Stock, 'id'>) => void;
  updateStock: (id: string, stock: Partial<Stock>) => void;
  deleteStock: (id: string) => void;
};

export const usePortfolioStore = create<PortfolioStore>()(
  persist(
    (set) => ({
      stocks: [],
      
      addStock: (stock) =>
        set((state) => ({
          stocks: [...state.stocks, { ...stock, id: Date.now().toString() }],
        })),
      
      updateStock: (id, updatedStock) =>
        set((state) => ({
          stocks: state.stocks.map((stock) =>
            stock.id === id ? { ...stock, ...updatedStock } : stock
          ),
        })),
      
      deleteStock: (id) =>
        set((state) => ({
          stocks: state.stocks.filter((stock) => stock.id !== id),
        })),
    }),
    {
      name: 'portfolio-storage', // name of localStorage key
    }
  )
);

export {};