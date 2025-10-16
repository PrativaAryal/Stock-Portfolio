import { useState } from 'react';
import { usePortfolioStore, Stock } from '../store/portfolioStore';

function Portfolio() {
  const { stocks, addStock, updateStock, deleteStock } = usePortfolioStore();
  const [showForm, setShowForm] = useState(false);
  const [editingStock, setEditingStock] = useState<Stock | null>(null);
  
  const [formData, setFormData] = useState({
    ticker: '',
    companyName: '',
    quantity: 0,
    purchasePrice: 0,
    currentPrice: 0,
    dateOfPurchase: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingStock) {
      updateStock(editingStock.id, formData);
      setEditingStock(null);
    } else {
      addStock(formData);
    }
    
    // Reset form
    setFormData({
      ticker: '',
      companyName: '',
      quantity: 0,
      purchasePrice: 0,
      currentPrice: 0,
      dateOfPurchase: '',
    });
    setShowForm(false);
  };

  const handleEdit = (stock: Stock) => {
    setEditingStock(stock);
    setFormData({
      ticker: stock.ticker,
      companyName: stock.companyName,
      quantity: stock.quantity,
      purchasePrice: stock.purchasePrice,
      currentPrice: stock.currentPrice,
      dateOfPurchase: stock.dateOfPurchase,
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this stock?')) {
      deleteStock(id);
    }
  };

  const calculateGainLoss = (stock: Stock) => {
    const gain = (stock.currentPrice - stock.purchasePrice) * stock.quantity;
    return gain.toFixed(2);
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>💼 My Portfolio</h2>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingStock(null);
            setFormData({
              ticker: '',
              companyName: '',
              quantity: 0,
              purchasePrice: 0,
              currentPrice: 0,
              dateOfPurchase: '',
            });
          }}
          style={{
            padding: '10px 20px',
            background: '#1976d2',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 'bold',
          }}
        >
          {showForm ? 'Cancel' : '+ Add Stock'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ 
          margin: '20px 0', 
          padding: '20px', 
          border: '1px solid #ddd',
          borderRadius: '8px',
          background: '#f9f9f9'
        }}>
          <h3>{editingStock ? 'Edit Stock' : 'Add New Stock'}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Ticker Symbol *</label>
              <input
                type="text"
                value={formData.ticker}
                onChange={(e) => setFormData({ ...formData, ticker: e.target.value.toUpperCase() })}
                required
                placeholder="e.g., AAPL"
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Company Name *</label>
              <input
                type="text"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                required
                placeholder="e.g., Apple Inc."
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Quantity *</label>
              <input
                type="number"
                value={formData.quantity || ''}
                onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
                required
                min="1"
                placeholder="e.g., 10"
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Purchase Price ($) *</label>
              <input
                type="number"
                value={formData.purchasePrice || ''}
                onChange={(e) => setFormData({ ...formData, purchasePrice: Number(e.target.value) })}
                required
                step="0.01"
                min="0"
                placeholder="e.g., 150.00"
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Current Price ($) *</label>
              <input
                type="number"
                value={formData.currentPrice || ''}
                onChange={(e) => setFormData({ ...formData, currentPrice: Number(e.target.value) })}
                required
                step="0.01"
                min="0"
                placeholder="e.g., 175.00"
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Date of Purchase *</label>
              <input
                type="date"
                value={formData.dateOfPurchase}
                onChange={(e) => setFormData({ ...formData, dateOfPurchase: e.target.value })}
                required
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
              />
            </div>
          </div>
          <button
            type="submit"
            style={{
              marginTop: '15px',
              padding: '10px 30px',
              background: '#4caf50',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 'bold',
            }}
          >
            {editingStock ? 'Update Stock' : 'Add Stock'}
          </button>
        </form>
      )}

      {stocks.length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          marginTop: '50px', 
          padding: '40px',
          background: '#f5f5f5',
          borderRadius: '8px'
        }}>
          <p style={{ fontSize: '18px', color: '#666' }}>
            📊 No stocks in your portfolio yet.
          </p>
          <p style={{ color: '#999' }}>
            Click "Add Stock" button above to get started!
          </p>
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ 
            width: '100%', 
            marginTop: '20px', 
            borderCollapse: 'collapse',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            background: 'white'
          }}>
            <thead>
              <tr style={{ background: '#f5f5f5' }}>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd', fontWeight: 'bold' }}>Ticker</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd', fontWeight: 'bold' }}>Company</th>
                <th style={{ padding: '12px', textAlign: 'right', borderBottom: '2px solid #ddd', fontWeight: 'bold' }}>Quantity</th>
                <th style={{ padding: '12px', textAlign: 'right', borderBottom: '2px solid #ddd', fontWeight: 'bold' }}>Purchase Price</th>
                <th style={{ padding: '12px', textAlign: 'right', borderBottom: '2px solid #ddd', fontWeight: 'bold' }}>Current Price</th>
                <th style={{ padding: '12px', textAlign: 'right', borderBottom: '2px solid #ddd', fontWeight: 'bold' }}>Gain/Loss</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd', fontWeight: 'bold' }}>Purchase Date</th>
                <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #ddd', fontWeight: 'bold' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {stocks.map((stock) => {
                const gainLoss = parseFloat(calculateGainLoss(stock));
                return (
                  <tr key={stock.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '12px', fontWeight: 'bold', color: '#1976d2' }}>{stock.ticker}</td>
                    <td style={{ padding: '12px' }}>{stock.companyName}</td>
                    <td style={{ padding: '12px', textAlign: 'right' }}>{stock.quantity}</td>
                    <td style={{ padding: '12px', textAlign: 'right' }}>${stock.purchasePrice.toFixed(2)}</td>
                    <td style={{ padding: '12px', textAlign: 'right' }}>${stock.currentPrice.toFixed(2)}</td>
                    <td style={{ 
                      padding: '12px', 
                      textAlign: 'right',
                      color: gainLoss >= 0 ? '#4caf50' : '#f44336',
                      fontWeight: 'bold'
                    }}>
                      {gainLoss >= 0 ? '+' : ''}${gainLoss}
                    </td>
                    <td style={{ padding: '12px' }}>{stock.dateOfPurchase}</td>
                    <td style={{ padding: '12px', textAlign: 'center' }}>
                      <button
                        onClick={() => handleEdit(stock)}
                        style={{
                          padding: '6px 12px',
                          marginRight: '5px',
                          background: '#2196f3',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '12px',
                        }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(stock.id)}
                        style={{
                          padding: '6px 12px',
                          background: '#f44336',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '12px',
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Portfolio;
export {};