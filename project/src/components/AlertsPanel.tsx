import { useState, useEffect } from 'react';

interface Alert {
  id: string;
  type: 'high' | 'medium' | 'low';
  message: string;
  timestamp: string;
}

export function AlertsPanel() {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    const generateAlert = () => {
      const alertTypes = ['high', 'medium', 'low'] as const;
      const messages = [
        'Suspicious transaction pattern detected',
        'Multiple failed login attempts',
        'Unusual spending behavior identified',
        'New device login detected',
        'High-risk merchant transaction',
      ];

      const newAlert: Alert = {
        id: Date.now().toString(),
        type: alertTypes[Math.floor(Math.random() * alertTypes.length)],
        message: messages[Math.floor(Math.random() * messages.length)],
        timestamp: new Date().toLocaleTimeString(),
      };

      setAlerts(prev => [newAlert, ...prev.slice(0, 4)]);
    };

    const interval = setInterval(generateAlert, 5000);
    generateAlert(); // Initial alert

    return () => clearInterval(interval);
  }, []);

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'high': return 'bg-red-100 border-red-500 text-red-700';
      case 'medium': return 'bg-yellow-100 border-yellow-500 text-yellow-700';
      case 'low': return 'bg-blue-100 border-blue-500 text-blue-700';
      default: return 'bg-gray-100 border-gray-500 text-gray-700';
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Real-time Alerts</h3>
        <div className="flex items-center">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2" />
          <span className="text-sm text-gray-600">Live</span>
        </div>
      </div>
      
      <div className="space-y-3 max-h-64 overflow-y-auto">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`p-3 rounded-lg border-l-4 ${getAlertColor(alert.type)} animate-fadeIn`}
          >
            <div className="flex justify-between items-start">
              <p className="text-sm font-medium">{alert.message}</p>
              <span className="text-xs opacity-75">{alert.timestamp}</span>
            </div>
            <div className="mt-1">
              <span className={`text-xs px-2 py-1 rounded ${
                alert.type === 'high' ? 'bg-red-200' :
                alert.type === 'medium' ? 'bg-yellow-200' : 'bg-blue-200'
              }`}>
                {alert.type.toUpperCase()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}