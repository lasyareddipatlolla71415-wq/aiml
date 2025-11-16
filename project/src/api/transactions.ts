// Mock API for transaction data
export const transactionsAPI = {
  async getTransactions(filter = 'all') {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const allTransactions = [
      { id: 'TXN001', amount: 1250.00, merchant: 'Amazon', status: 'flagged', risk: 85, time: '14:32:15' },
      { id: 'TXN002', amount: 89.99, merchant: 'Starbucks', status: 'approved', risk: 15, time: '14:28:42' },
      { id: 'TXN003', amount: 2500.00, merchant: 'Best Buy', status: 'blocked', risk: 95, time: '14:25:18' },
      { id: 'TXN004', amount: 45.50, merchant: 'Gas Station', status: 'approved', risk: 10, time: '14:22:03' },
      { id: 'TXN005', amount: 999.99, merchant: 'Online Store', status: 'flagged', risk: 78, time: '14:18:27' },
      { id: 'TXN006', amount: 156.75, merchant: 'Restaurant', status: 'approved', risk: 25, time: '14:15:12' },
      { id: 'TXN007', amount: 3200.00, merchant: 'Electronics', status: 'flagged', risk: 92, time: '14:10:45' }
    ];
    
    return filter === 'all' ? allTransactions : allTransactions.filter(t => t.status === filter);
  },

  async blockTransaction(id: string) {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      success: true,
      message: `Transaction ${id} has been blocked`,
      updatedTransaction: { id, status: 'blocked' }
    };
  },

  async approveTransaction(id: string) {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      success: true,
      message: `Transaction ${id} has been approved`,
      updatedTransaction: { id, status: 'approved' }
    };
  }
};