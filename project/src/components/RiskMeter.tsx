import { useState, useEffect } from 'react';
import { Gauge, TrendingUp, AlertCircle } from 'lucide-react';

export function RiskMeter() {
  const [riskLevel, setRiskLevel] = useState(65);
  const [trend, setTrend] = useState<'up' | 'down' | 'stable'>('stable');

  useEffect(() => {
    const interval = setInterval(() => {
      const newRisk = Math.max(0, Math.min(100, riskLevel + (Math.random() - 0.5) * 10));
      const oldRisk = riskLevel;
      setRiskLevel(newRisk);
      
      if (newRisk > oldRisk + 2) setTrend('up');
      else if (newRisk < oldRisk - 2) setTrend('down');
      else setTrend('stable');
    }, 3000);
    
    return () => clearInterval(interval);
  }, [riskLevel]);

  const getRiskColor = () => {
    if (riskLevel < 30) return 'text-green-400';
    if (riskLevel < 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getRiskBg = () => {
    if (riskLevel < 30) return 'from-green-500 to-green-600';
    if (riskLevel < 70) return 'from-yellow-500 to-yellow-600';
    return 'from-red-500 to-red-600';
  };

  return (
    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
      <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
        <Gauge className="w-5 h-5 text-cyan-400" />
        Global Risk Meter
      </h3>
      
      <div className="text-center">
        <div className="relative w-32 h-32 mx-auto mb-4">
          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#374151"
              strokeWidth="2"
            />
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="2"
              strokeDasharray={`${riskLevel}, 100`}
              className="transition-all duration-1000"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" className={`stop-color-${getRiskBg().split(' ')[0].replace('from-', '')}`} />
                <stop offset="100%" className={`stop-color-${getRiskBg().split(' ')[1].replace('to-', '')}`} />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className={`text-2xl font-bold ${getRiskColor()}`}>
                {Math.round(riskLevel)}%
              </div>
              <div className="flex items-center justify-center gap-1 mt-1">
                {trend === 'up' && <TrendingUp className="w-3 h-3 text-red-400" />}
                {trend === 'down' && <TrendingUp className="w-3 h-3 text-green-400 rotate-180" />}
                {trend === 'stable' && <AlertCircle className="w-3 h-3 text-gray-400" />}
              </div>
            </div>
          </div>
        </div>
        
        <div className="text-sm text-slate-400">
          {riskLevel < 30 && 'Low Risk - System Secure'}
          {riskLevel >= 30 && riskLevel < 70 && 'Medium Risk - Monitor Closely'}
          {riskLevel >= 70 && 'High Risk - Take Action'}
        </div>
      </div>
    </div>
  );
}