import { useState, useEffect } from 'react';
import { Brain, Cpu, Activity } from 'lucide-react';

export function AIInsights() {
  const [insights, setInsights] = useState([
    { type: 'pattern', message: 'Detected card testing pattern from 5 IPs', confidence: 94 },
    { type: 'anomaly', message: 'Unusual spending velocity detected', confidence: 87 },
    { type: 'prediction', message: 'Fraud spike predicted in next 2 hours', confidence: 76 }
  ]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'pattern': return <Brain className="w-4 h-4 text-purple-400" />;
      case 'anomaly': return <Activity className="w-4 h-4 text-orange-400" />;
      case 'prediction': return <Cpu className="w-4 h-4 text-blue-400" />;
      default: return <Brain className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
      <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
        <Brain className="w-5 h-5 text-purple-400" />
        AI Insights
      </h3>
      <div className="space-y-3">
        {insights.map((insight, index) => (
          <div key={index} className="p-3 bg-slate-700/30 rounded-lg">
            <div className="flex items-start gap-2 mb-2">
              {getIcon(insight.type)}
              <p className="text-slate-300 text-sm flex-1">{insight.message}</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-slate-600 rounded-full h-1">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-blue-500 h-1 rounded-full transition-all duration-1000"
                  style={{ width: `${insight.confidence}%` }}
                />
              </div>
              <span className="text-xs text-slate-400">{insight.confidence}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}