import { useState, useEffect } from 'react';
import { Shield, AlertTriangle, Activity, Clock } from 'lucide-react';
import { MetricsCard } from './MetricsCard';
import { TransactionTable } from './TransactionTable';
import { FraudChart } from './FraudChart';
import { FeatureCards } from './FeatureCards';
import { RealTimeIndicator } from './RealTimeIndicator';
import { AlertSystem } from './AlertSystem';
import { SearchFilters } from './SearchFilters';
import { ExportData } from './ExportData';
import { QuickSettings } from './QuickSettings';
import { LiveThreatMap } from './LiveThreatMap';
import { AIInsights } from './AIInsights';
import { VoiceCommands } from './VoiceCommands';
import { RiskMeter } from './RiskMeter';
import { DeviceFingerprinting } from './DeviceFingerprinting';
import { RealTimeDataService } from '../lib/realTimeData';
import type { Transaction, FraudMetrics } from '../types';

interface DashboardProps {
  onLogout?: () => void;
}

export function Dashboard({ onLogout }: DashboardProps = {}) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [metrics, setMetrics] = useState<FraudMetrics>({
    flagged_transactions: 0,
    prevented_fraud_amount: 0,
    ai_accuracy: 96.7,
    response_time: 1.2,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const realTimeService = RealTimeDataService.getInstance();
    
    const handleRealTimeData = (data: any) => {
      setTransactions(prev => [data.transaction, ...prev.slice(0, 19)]); // Keep last 20
      setMetrics(data.metrics);
      setLoading(false);
    };

    realTimeService.subscribe(handleRealTimeData);
    
    return () => {
      realTimeService.unsubscribe(handleRealTimeData);
    };
  }, []);

  const handleBlockTransaction = async (id: string) => {
    console.log('Blocking transaction:', id);
    loadData();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading SecurePay Dashboard...</div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3">
                <Shield className="w-8 h-8 text-cyan-400" />
                <h1 className="text-2xl font-bold text-white">SecurePay Fraud Detection</h1>
                <RealTimeIndicator isActive={!loading} />
              </div>
              <p className="text-slate-400 mt-2">Real-time AI-powered payment fraud monitoring system</p>
            </div>
            <div className="flex items-center gap-4">
              <AlertSystem />
              {onLogout && (
                <button
                  onClick={onLogout}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                >
                  <span>🚪</span>
                  Logout
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SearchFilters 
          onSearch={(query) => console.log('Search:', query)}
          onFilter={(filters) => console.log('Filters:', filters)}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricsCard
            title="Flagged Transactions"
            value={metrics.flagged_transactions}
            icon={AlertTriangle}
            color="text-amber-400"
            bgColor="bg-amber-500/10"
          />
          <MetricsCard
            title="Prevented Fraud"
            value={`$${metrics.prevented_fraud_amount.toLocaleString()}`}
            icon={Shield}
            color="text-emerald-400"
            bgColor="bg-emerald-500/10"
          />
          <MetricsCard
            title="AI Accuracy"
            value={`${metrics.ai_accuracy}%`}
            icon={Activity}
            color="text-cyan-400"
            bgColor="bg-cyan-500/10"
          />
          <MetricsCard
            title="Response Time"
            value={`${metrics.response_time}s`}
            icon={Clock}
            color="text-violet-400"
            bgColor="bg-violet-500/10"
          />
        </div>

        <FraudChart transactions={transactions} />

        <TransactionTable
          transactions={transactions}
          onBlock={handleBlockTransaction}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <RiskMeter />
          <LiveThreatMap />
          <AIInsights />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <DeviceFingerprinting />
          <VoiceCommands />
        </div>

        <FeatureCards />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <ExportData />
          <QuickSettings />
        </div>
      </main>
    </div>
  );
}
