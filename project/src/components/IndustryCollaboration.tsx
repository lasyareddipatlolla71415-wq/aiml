export function IndustryCollaboration() {
  const partners = [
    { name: 'Global Banking Consortium', members: 150, threats: 2847, status: 'Active' },
    { name: 'FinTech Security Alliance', members: 89, threats: 1923, status: 'Active' },
    { name: 'Payment Processors Network', members: 67, threats: 1456, status: 'Active' },
    { name: 'Crypto Exchange Coalition', members: 34, threats: 892, status: 'Pending' },
  ];

  const sharedThreats = [
    { type: 'Account Takeover', reports: 1247, severity: 'High', trend: '+12%' },
    { type: 'Card Testing', reports: 892, severity: 'Medium', trend: '-8%' },
    { type: 'Synthetic Identity', reports: 634, severity: 'High', trend: '+25%' },
    { type: 'Money Laundering', reports: 456, severity: 'Critical', trend: '+5%' },
  ];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-white mb-6">Industry Collaboration</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-bold text-white mb-4">Partner Networks</h3>
          <div className="space-y-4">
            {partners.map((partner, index) => (
              <div key={index} className="p-4 bg-slate-700/50 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-white font-medium">{partner.name}</h4>
                  <span className={`text-xs px-2 py-1 rounded ${
                    partner.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                  }`}>
                    {partner.status}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300">{partner.members} Members</span>
                  <span className="text-slate-400">{partner.threats} Threats Shared</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-bold text-white mb-4">Shared Threat Intelligence</h3>
          <div className="space-y-4">
            {sharedThreats.map((threat, index) => (
              <div key={index} className="p-4 bg-slate-700/50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white font-medium">{threat.type}</span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    threat.severity === 'Critical' ? 'bg-red-500/20 text-red-400' :
                    threat.severity === 'High' ? 'bg-orange-500/20 text-orange-400' :
                    'bg-amber-500/20 text-amber-400'
                  }`}>
                    {threat.severity}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300">{threat.reports} Reports</span>
                  <span className={`${threat.trend.startsWith('+') ? 'text-red-400' : 'text-emerald-400'}`}>
                    {threat.trend}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
        <h3 className="text-xl font-bold text-white mb-4">Global Collaboration Benefits</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">🌐</span>
            </div>
            <h4 className="text-white font-medium mb-2">500+ Partners</h4>
            <p className="text-slate-400 text-sm">Global network of financial institutions</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">🛡️</span>
            </div>
            <h4 className="text-white font-medium mb-2">Real-time Sharing</h4>
            <p className="text-slate-400 text-sm">Instant threat intelligence distribution</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">📊</span>
            </div>
            <h4 className="text-white font-medium mb-2">Shared Database</h4>
            <p className="text-slate-400 text-sm">Blacklisted accounts and IPs database</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">🔒</span>
            </div>
            <h4 className="text-white font-medium mb-2">Privacy First</h4>
            <p className="text-slate-400 text-sm">Encrypted, anonymized data sharing</p>
          </div>
        </div>
      </div>
    </div>
  );
}