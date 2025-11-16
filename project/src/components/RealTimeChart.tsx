import { useEffect, useState } from 'react';

export function RealTimeChart() {
  const [data, setData] = useState<number[]>([]);
  const [labels, setLabels] = useState<string[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const timeLabel = now.toLocaleTimeString();
      const value = Math.floor(Math.random() * 100) + 50;

      setData(prev => [...prev.slice(-19), value]);
      setLabels(prev => [...prev.slice(-19), timeLabel]);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const maxValue = Math.max(...data, 100);

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h3 className="text-lg font-semibold mb-4">Real-time Transaction Monitoring</h3>
      <div className="h-64 flex items-end space-x-1">
        {data.map((value, index) => (
          <div key={index} className="flex-1 flex flex-col items-center">
            <div
              className="bg-blue-500 w-full rounded-t transition-all duration-300"
              style={{ height: `${(value / maxValue) * 200}px` }}
            />
            {index % 5 === 0 && (
              <span className="text-xs text-gray-500 mt-1 transform -rotate-45">
                {labels[index]?.split(':').slice(0, 2).join(':')}
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-between text-sm text-gray-600">
        <span>Transactions per minute</span>
        <span className="text-green-600">Live • {data[data.length - 1] || 0} TPS</span>
      </div>
    </div>
  );
}