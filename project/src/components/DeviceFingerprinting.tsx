import { useState } from 'react';
import { Smartphone, Laptop, Globe, Shield } from 'lucide-react';

export function DeviceFingerprinting() {
  const [devices] = useState([
    { id: 1, type: 'mobile', name: 'iPhone 14 Pro', risk: 15, location: 'New York', trusted: true },
    { id: 2, type: 'desktop', name: 'Chrome/Windows', risk: 85, location: 'Unknown', trusted: false },
    { id: 3, type: 'tablet', name: 'iPad Air', risk: 25, location: 'California', trusted: true },
    { id: 4, type: 'mobile', name: 'Android/Samsung', risk: 95, location: 'Russia', trusted: false }
  ]);

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case 'mobile': return <Smartphone className="w-4 h-4" />;
      case 'desktop': return <Laptop className="w-4 h-4" />;
      case 'tablet': return <Smartphone className="w-4 h-4" />;
      default: return <Globe className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
      <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
        <Shield className="w-5 h-5 text-blue-400" />
        Device Fingerprinting
      </h3>
      
      <div className="space-y-3">
        {devices.map(device => (
          <div key={device.id} className="flex items-center justify-between p-2 bg-slate-700/30 rounded">
            <div className="flex items-center gap-3">
              <div className={device.trusted ? 'text-green-400' : 'text-red-400'}>
                {getDeviceIcon(device.type)}
              </div>
              <div>
                <p className="text-white text-sm font-medium">{device.name}</p>
                <p className="text-slate-400 text-xs">{device.location}</p>
              </div>
            </div>
            <div className="text-right">
              <div className={`text-sm font-medium ${
                device.risk < 30 ? 'text-green-400' :
                device.risk < 70 ? 'text-yellow-400' : 'text-red-400'
              }`}>
                {device.risk}%
              </div>
              <div className={`text-xs ${device.trusted ? 'text-green-400' : 'text-red-400'}`}>
                {device.trusted ? 'Trusted' : 'Suspicious'}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}