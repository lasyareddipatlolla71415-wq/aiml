import { useState, useEffect } from 'react';
import { Bell, X, AlertTriangle, Shield, Info } from 'lucide-react';
import { RealTimeDataService } from '../lib/realTimeData';

interface Alert {
  id: string;
  type: 'high' | 'medium' | 'low';
  message: string;
  timestamp: string;
}

export function AlertSystem() {
  const [alerts, setAlerts] = useState<Alert[]>([
    { id: '1', type: 'high', message: 'High-risk transaction blocked', timestamp: new Date().toLocaleTimeString() },
    { id: '2', type: 'medium', message: 'Unusual login location detected', timestamp: new Date().toLocaleTimeString() }
  ]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const realTimeService = RealTimeDataService.getInstance();
    
    const handleRealTimeData = (data: any) => {
      if (data.transaction.risk_score > 80) {
        const newAlert = {
          id: Date.now().toString(),
          type: 'high' as const,
          message: `High-risk transaction: $${data.transaction.amount} blocked`,
          timestamp: new Date().toLocaleTimeString()
        };
        setAlerts(prev => [newAlert, ...prev.slice(0, 4)]);
      }
    };

    realTimeService.subscribe(handleRealTimeData);
    
    return () => {
      realTimeService.unsubscribe(handleRealTimeData);
    };
  }, []);

  const removeAlert = (id: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'high': return <AlertTriangle className="w-4 h-4 text-red-400" />;
      case 'medium': return <Shield className="w-4 h-4 text-yellow-400" />;
      case 'low': return <Info className="w-4 h-4 text-blue-400" />;
      default: return <Info className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-slate-300 hover:text-white hover:bg-slate-700/50 rounded-lg transition-all duration-200"
      >
        <Bell className="w-5 h-5" />
        {alerts.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-medium animate-pulse">
            {alerts.length}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-12 w-72 bg-slate-900/95 backdrop-blur-sm border border-slate-600 rounded-xl shadow-2xl z-[9999]">
            <div className="p-3 border-b border-slate-700/50">
              <h3 className="text-white font-medium text-sm">Security Alerts</h3>
            </div>
            <div className="max-h-60 overflow-y-auto">
              {alerts.length === 0 ? (
                <div className="p-4 text-center">
                  <Bell className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                  <p className="text-slate-400 text-sm">No new alerts</p>
                </div>
              ) : (
                alerts.map(alert => (
                  <div key={alert.id} className="p-3 hover:bg-slate-800/50 transition-colors border-b border-slate-700/30 last:border-b-0">
                    <div className="flex items-start gap-3">
                      {getAlertIcon(alert.type)}
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-medium leading-tight">{alert.message}</p>
                        <p className="text-slate-400 text-xs mt-1">{alert.timestamp}</p>
                      </div>
                      <button 
                        onClick={() => removeAlert(alert.id)} 
                        className="text-slate-500 hover:text-slate-300 transition-colors p-1"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            {alerts.length > 0 && (
              <div className="p-2 border-t border-slate-700/50">
                <button 
                  onClick={() => setAlerts([])} 
                  className="w-full text-xs text-slate-400 hover:text-white transition-colors py-1"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}