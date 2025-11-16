export function Reports() {
  const reports = [
    { name: 'Daily Fraud Summary', date: '2024-01-15', status: 'Ready', size: '2.3 MB' },
    { name: 'Weekly Analytics Report', date: '2024-01-14', status: 'Ready', size: '5.7 MB' },
    { name: 'Monthly Compliance Report', date: '2024-01-01', status: 'Processing', size: '12.1 MB' },
    { name: 'Risk Assessment Report', date: '2024-01-10', status: 'Ready', size: '3.8 MB' },
  ];

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">Reports</h1>
        <button className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg">
          Generate New Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-2">Total Reports</h3>
          <p className="text-3xl font-bold text-cyan-400">247</p>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-2">This Month</h3>
          <p className="text-3xl font-bold text-emerald-400">18</p>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-2">Processing</h3>
          <p className="text-3xl font-bold text-amber-400">3</p>
        </div>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-700">
          <h2 className="text-xl font-bold text-white">Recent Reports</h2>
        </div>
        <div className="divide-y divide-slate-700">
          {reports.map((report, index) => (
            <div key={index} className="px-6 py-4 flex items-center justify-between hover:bg-slate-700/30">
              <div>
                <h3 className="text-white font-medium">{report.name}</h3>
                <p className="text-slate-400 text-sm">{report.date} • {report.size}</p>
              </div>
              <div className="flex items-center space-x-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  report.status === 'Ready' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                }`}>
                  {report.status}
                </span>
                {report.status === 'Ready' && (
                  <button className="text-cyan-400 hover:text-cyan-300 text-sm">Download</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}