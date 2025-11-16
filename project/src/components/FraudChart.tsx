import { useEffect, useState } from 'react';
import type { Transaction } from '../types';

interface FraudChartProps {
  transactions: Transaction[];
}

export function FraudChart({ transactions }: FraudChartProps) {
  const [fraudTypes, setFraudTypes] = useState<{ type: string; count: number }[]>([]);

  useEffect(() => {
    const types = transactions
      .filter(t => t.fraud_type)
      .reduce((acc, t) => {
        const type = t.fraud_type || 'Unknown';
        acc[type] = (acc[type] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

    const sortedTypes = Object.entries(types)
      .map(([type, count]) => ({ type, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    setFraudTypes(sortedTypes);
  }, [transactions]);

  const maxCount = Math.max(...fraudTypes.map(f => f.count), 1);
  const colors = ['bg-red-500', 'bg-amber-500', 'bg-cyan-500', 'bg-emerald-500', 'bg-violet-500'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
        <h2 className="text-xl font-bold text-white mb-4">Fraud Types Distribution</h2>
        <div className="space-y-4">
          {fraudTypes.map((fraud, index) => (
            <div key={fraud.type}>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-slate-300">{fraud.type}</span>
                <span className="text-sm font-medium text-white">{fraud.count}</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div
                  className={`${colors[index % colors.length]} h-2 rounded-full transition-all duration-500`}
                  style={{ width: `${(fraud.count / maxCount) * 100}%` }}
                />
              </div>
            </div>
          ))}
          {fraudTypes.length === 0 && (
            <p className="text-slate-400 text-center py-8">No fraud detected</p>
          )}
        </div>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
        <h2 className="text-xl font-bold text-white mb-4">Real-Time Monitoring</h2>
        <div className="space-y-3">
          {transactions.slice(0, 5).map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg"
            >
              <div>
                <div className="text-sm font-medium text-white">{transaction.transaction_id}</div>
                <div className="text-xs text-slate-400">
                  {new Date(transaction.timestamp).toLocaleTimeString()}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-white">${transaction.amount}</div>
                <div
                  className={`text-xs font-medium ${
                    transaction.risk_score >= 80
                      ? 'text-red-400'
                      : transaction.risk_score >= 50
                      ? 'text-amber-400'
                      : 'text-emerald-400'
                  }`}
                >
                  Risk: {transaction.risk_score}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
