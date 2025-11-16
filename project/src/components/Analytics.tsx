import { useState, useEffect } from 'react';
import { analyticsAPI } from '../api/analytics';

export function Analytics() {
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('fraud-rate');
  const [kpiData, setKpiData] = useState(null);
  const [fraudTrends, setFraudTrends] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalyticsData();
  }, [timeRange]);

  const loadAnalyticsData = async () => {
    setLoading(true);
    try {
      const [kpis, trends] = await Promise.all([
        analyticsAPI.getKPIMetrics(),
        analyticsAPI.getFraudTrends(timeRange)
      ]);
      setKpiData(kpis);
      setFraudTrends(trends);
    } catch (error) {
      console.error('Failed to load analytics data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fraudDetectionData = [85, 92, 78, 95, 88, 91, 96, 89, 94, 87, 93, 98];
  const transactionVolumeData = [1200, 1450, 1100, 1650, 1300, 1550, 1750, 1400, 1600, 1350, 1700, 1850];
  const riskScoreData = [65, 72, 58, 85, 68, 71, 89, 74, 82, 67, 78, 91];

  const kpiMetrics = kpiData ? [
    { name: 'Total Users', value: kpiData.totalUsers.toLocaleString(), change: '+15.2%', trend: 'up' },
    { name: 'Active Users', value: kpiData.activeUsers.toLocaleString(), change: '+8.7%', trend: 'up' },
    { name: 'New Signups', value: kpiData.newSignups.toString(), change: '+12.3%', trend: 'up' },
    { name: 'Fraud Detected', value: kpiData.fraudDetected.toLocaleString(), change: '+8.7%', trend: 'up' },
    { name: 'Accuracy Rate', value: kpiData.accuracyRate + '%', change: '+2.1%', trend: 'up' },
    { name: 'Blocked Amount', value: '$' + kpiData.blockedAmount + 'M', change: '+18.5%', trend: 'up' }
  ] : [];

  const fraudTypes = [
    { type: 'Card Testing', count: 3247, percentage: 35, color: 'bg-red-500' },
    { type: 'Account Takeover', count: 2156, percentage: 25, color: 'bg-orange-500' },
    { type: 'Identity Theft', count: 1834, percentage: 20, color: 'bg-amber-500' },
    { type: 'Synthetic ID', count: 1245, percentage: 12, color: 'bg-yellow-500' },
    { type: 'Other', count: 892, percentage: 8, color: 'bg-slate-500' }
  ];

  const geographicData = [
    { region: 'North America', transactions: 45.2, fraud: 2.1, risk: 'Low' },
    { region: 'Europe', transactions: 28.7, fraud: 1.8, risk: 'Low' },
    { region: 'Asia Pacific', transactions: 18.9, fraud: 3.2, risk: 'Medium' },
    { region: 'Latin America', transactions: 4.8, fraud: 4.7, risk: 'High' },
    { region: 'Africa', transactions: 2.4, fraud: 6.1, risk: 'High' }
  ];

  const hourlyPattern = [
    { hour: '00', transactions: 120, fraud: 15 },
    { hour: '06', transactions: 450, fraud: 8 },
    { hour: '12', transactions: 1200, fraud: 25 },
    { hour: '18', transactions: 980, fraud: 18 },
    { hour: '24', transactions: 200, fraud: 12 }
  ];

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">Advanced Analytics</h1>
        <div className="flex space-x-4">
          <select 
            value={timeRange} 
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-slate-700 text-white px-4 py-2 rounded-lg border border-slate-600"
          >
            <option value="1d">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>
        </div>
      </div>
      
      {/* KPI Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {kpiMetrics.map((metric, index) => (
          <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700">
            <h4 className="text-slate-400 text-sm mb-1">{metric.name}</h4>
            <p className="text-2xl font-bold text-white mb-1">{metric.value}</p>
            <span className={`text-sm ${metric.trend === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
              {metric.change}
            </span>
          </div>
        ))}
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-bold text-white mb-4">Fraud Detection Trends</h3>
          {loading ? (
            <div className="h-64 flex items-center justify-center">
              <div className="text-slate-400">Loading...</div>
            </div>
          ) : (
            <div className="h-64 flex items-end space-x-1">
              {fraudTrends.map((value, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div className="bg-cyan-500 w-full rounded-t transition-all" style={{ height: `${(value/100) * 200}px` }} />
                  <span className="text-xs text-slate-400 mt-1">{value}%</span>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-bold text-white mb-4">Transaction Volume vs Risk</h3>
          <div className="h-64 relative">
            <div className="absolute inset-0 flex items-end space-x-1">
              {transactionVolumeData.map((value, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div className="bg-emerald-500 w-full rounded-t" style={{ height: `${(value/2000) * 150}px` }} />
                  <div className="bg-red-500 w-full" style={{ height: `${(riskScoreData[index]/100) * 50}px` }} />
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center space-x-4 mt-4">
            <div className="flex items-center"><div className="w-3 h-3 bg-emerald-500 rounded mr-2"></div><span className="text-sm text-slate-300">Volume</span></div>
            <div className="flex items-center"><div className="w-3 h-3 bg-red-500 rounded mr-2"></div><span className="text-sm text-slate-300">Risk</span></div>
          </div>
        </div>
      </div>

      {/* Fraud Types & Geographic Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-bold text-white mb-4">Fraud Types Distribution</h3>
          <div className="space-y-3">
            {fraudTypes.map((fraud, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded ${fraud.color}`}></div>
                  <span className="text-slate-300">{fraud.type}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-slate-700 rounded-full h-2">
                    <div className={`h-2 rounded-full ${fraud.color}`} style={{ width: `${fraud.percentage}%` }}></div>
                  </div>
                  <span className="text-white font-medium">{fraud.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-bold text-white mb-4">Geographic Risk Analysis</h3>
          <div className="space-y-3">
            {geographicData.map((geo, index) => (
              <div key={index} className="p-3 bg-slate-700/50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white font-medium">{geo.region}</span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    geo.risk === 'High' ? 'bg-red-500/20 text-red-400' :
                    geo.risk === 'Medium' ? 'bg-amber-500/20 text-amber-400' :
                    'bg-emerald-500/20 text-emerald-400'
                  }`}>
                    {geo.risk} Risk
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300">{geo.transactions}% Transactions</span>
                  <span className="text-slate-400">{geo.fraud}% Fraud Rate</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hourly Patterns & Advanced Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-bold text-white mb-4">24-Hour Activity Pattern</h3>
          <div className="h-48 flex items-end justify-between">
            {hourlyPattern.map((hour, index) => (
              <div key={index} className="flex flex-col items-center space-y-2">
                <div className="flex flex-col items-center space-y-1">
                  <div className="bg-cyan-500 w-8 rounded-t" style={{ height: `${(hour.transactions/1200) * 120}px` }} />
                  <div className="bg-red-500 w-8 rounded-t" style={{ height: `${(hour.fraud/25) * 40}px` }} />
                </div>
                <span className="text-xs text-slate-400">{hour.hour}:00</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-bold text-white mb-4">User Authentication Metrics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-slate-300">Login Success Rate</span>
              <span className="text-emerald-400 font-bold">98.7%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-300">MFA Completion</span>
              <span className="text-emerald-400 font-bold">94.2%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-300">Account Security Score</span>
              <span className="text-cyan-400 font-bold">93.0%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-300">Failed Login Attempts</span>
              <span className="text-red-400 font-bold">156</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-300">Avg Session Duration</span>
              <span className="text-amber-400 font-bold">24.5min</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}