import { useState, useEffect } from 'react';
import { Zap, TrendingUp, Users, MapPin } from 'lucide-react';

export function LiveThreatMap() {
  const [threats, setThreats] = useState([
    { id: 1, location: 'New York', count: 12, severity: 'high' },
    { id: 2, location: 'California', count: 8, severity: 'medium' },
    { id: 3, location: 'Texas', count: 5, severity: 'low' }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setThreats(prev => prev.map(threat => ({
        ...threat,
        count: Math.max(0, threat.count + Math.floor(Math.random() * 3) - 1)
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
      <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
        <MapPin className="w-5 h-5 text-red-400" />
        Live Threat Map
      </h3>
      <div className="space-y-3">
        {threats.map(threat => (
          <div key={threat.id} className="flex items-center justify-between p-2 bg-slate-700/30 rounded">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${
                threat.severity === 'high' ? 'bg-red-400 animate-pulse' :
                threat.severity === 'medium' ? 'bg-yellow-400' : 'bg-green-400'
              }`} />
              <span className="text-slate-300 text-sm">{threat.location}</span>
            </div>
            <span className="text-white font-medium">{threat.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}