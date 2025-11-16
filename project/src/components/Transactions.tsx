import { useState, useEffect } from 'react';
import { SearchFilters } from './SearchFilters';
import { RealTimeDataService } from '../lib/realTimeData';

export function Transactions() {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [transactions, setTransactions] = useState([
    { id: 'TXN001', amount: 1250.00, merchant: 'Amazon', status: 'flagged', risk: 85, time: '14:32:15' },
    { id: 'TXN002', amount: 89.99, merchant: 'Starbucks', status: 'approved', risk: 15, time: '14:28:42' },
    { id: 'TXN003', amount: 2500.00, merchant: 'Best Buy', status: 'blocked', risk: 95, time: '14:25:18' },
  ]);

  useEffect(() => {
    const realTimeService = RealTimeDataService.getInstance();
    
    const handleRealTimeData = (data: any) => {
      const newTransaction = {
        id: data.transaction.transaction_id,
        amount: data.transaction.amount,
        merchant: data.transaction.location,
        status: data.transaction.status,
        risk: data.transaction.risk_score,
        time: new Date(data.transaction.timestamp).toLocaleTimeString()
      };
      setTransactions(prev => [newTransaction, ...prev.slice(0, 19)]);
    };

    realTimeService.subscribe(handleRealTimeData);
    
    return () => {
      realTimeService.unsubscribe(handleRealTimeData);
    };
  }, []);

  const filteredTransactions = transactions.filter(t => {
    const matchesFilter = filter === 'all' || t.status === filter;
    const matchesSearch = searchQuery === '' || 
      t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.merchant.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">Transactions</h1>
        <select 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
          className="bg-slate-700 text-white px-4 py-2 rounded-lg border border-slate-600"
        >
          <option value="all">All Transactions</option>
          <option value="approved">Approved</option>
          <option value="flagged">Flagged</option>
          <option value="blocked">Blocked</option>
        </select>
      </div>

      <SearchFilters 
        onSearch={setSearchQuery}
        onFilter={(filters) => setFilter(filters.status)}
      />

      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-900/50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Merchant</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Risk Score</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {filteredTransactions.map((transaction) => (
              <tr key={transaction.id} className="hover:bg-slate-700/30">
                <td className="px-6 py-4 text-sm text-slate-300">{transaction.id}</td>
                <td className="px-6 py-4 text-sm font-medium text-white">${transaction.amount}</td>
                <td className="px-6 py-4 text-sm text-slate-300">{transaction.merchant}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`font-bold ${
                    transaction.risk >= 80 ? 'text-red-400' : 
                    transaction.risk >= 50 ? 'text-amber-400' : 'text-emerald-400'
                  }`}>
                    {transaction.risk}%
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    transaction.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400' :
                    transaction.status === 'flagged' ? 'bg-amber-500/10 text-amber-400' :
                    'bg-red-500/10 text-red-400'
                  }`}>
                    {transaction.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-400">{transaction.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}