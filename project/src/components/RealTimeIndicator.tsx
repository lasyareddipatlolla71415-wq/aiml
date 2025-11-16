import { useState, useEffect } from 'react';

interface RealTimeIndicatorProps {
  isActive: boolean;
}

export function RealTimeIndicator({ isActive }: RealTimeIndicatorProps) {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (isActive) {
      const interval = setInterval(() => {
        setPulse(prev => !prev);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isActive]);

  return (
    <div className="flex items-center gap-2 text-sm">
      <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-green-400' : 'bg-red-400'} ${pulse && isActive ? 'animate-pulse' : ''}`}></div>
      <span className={isActive ? 'text-green-400' : 'text-red-400'}>
        {isActive ? 'Live Data' : 'Offline'}
      </span>
    </div>
  );
}