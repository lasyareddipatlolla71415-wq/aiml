import { useState } from 'react';

export function MultiFactorAuth() {
  const [selectedMethod, setSelectedMethod] = useState('biometric');

  const authMethods = [
    { id: 'biometric', name: 'Biometric Verification', icon: '👆', status: 'Active' },
    { id: 'sms', name: 'SMS OTP', icon: '📱', status: 'Active' },
    { id: 'email', name: 'Email Verification', icon: '📧', status: 'Active' },
    { id: 'authenticator', name: 'Authenticator App', icon: '🔐', status: 'Inactive' },
  ];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-white mb-6">Multi-Factor Authentication</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-bold text-white mb-4">Authentication Methods</h3>
          <div className="space-y-4">
            {authMethods.map((method) => (
              <div key={method.id} className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{method.icon}</span>
                  <div>
                    <h4 className="text-white font-medium">{method.name}</h4>
                    <p className={`text-sm ${method.status === 'Active' ? 'text-emerald-400' : 'text-slate-400'}`}>
                      {method.status}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedMethod(method.id)}
                  className={`px-4 py-2 rounded-lg text-sm ${
                    selectedMethod === method.id 
                      ? 'bg-cyan-600 text-white' 
                      : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
                  }`}
                >
                  Configure
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-bold text-white mb-4">Security Statistics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-slate-300">Authentication Success Rate</span>
              <span className="text-emerald-400 font-bold">99.2%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-300">Failed Attempts Blocked</span>
              <span className="text-red-400 font-bold">1,247</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-300">Average Response Time</span>
              <span className="text-cyan-400 font-bold">1.8s</span>
            </div>
            <div className="mt-6 p-4 bg-slate-700/50 rounded-lg">
              <h4 className="text-white font-medium mb-2">Security Features</h4>
              <ul className="text-slate-300 text-sm space-y-1">
                <li>• Biometric verification for high-value transactions</li>
                <li>• OTP for secure authentication</li>
                <li>• Risk-based authentication triggers</li>
                <li>• Device fingerprinting</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}