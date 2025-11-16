export function ContinuousLearning() {
  const learningMetrics = [
    { name: 'Model Accuracy', current: 96.7, previous: 95.2, trend: 'up' },
    { name: 'False Positive Rate', current: 2.1, previous: 3.4, trend: 'down' },
    { name: 'Detection Speed', current: 1.2, previous: 1.8, trend: 'down' },
    { name: 'Pattern Recognition', current: 94.5, previous: 91.8, trend: 'up' },
  ];

  const recentUpdates = [
    { date: '2024-01-15', update: 'Enhanced transaction velocity detection', impact: 'High' },
    { date: '2024-01-14', update: 'New geolocation risk patterns added', impact: 'Medium' },
    { date: '2024-01-13', update: 'Improved device fingerprinting algorithm', impact: 'High' },
    { date: '2024-01-12', update: 'Updated merchant risk scoring', impact: 'Low' },
  ];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-white mb-6">Continuous Learning</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-bold text-white mb-4">Learning Metrics</h3>
          <div className="space-y-4">
            {learningMetrics.map((metric, index) => (
              <div key={index} className="p-4 bg-slate-700/50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white font-medium">{metric.name}</span>
                  <span className={`text-sm ${metric.trend === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
                    {metric.trend === 'up' ? '↗' : '↘'} {Math.abs(metric.current - metric.previous).toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300">Current: {metric.current}%</span>
                  <span className="text-slate-400">Previous: {metric.previous}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-bold text-white mb-4">Recent Model Updates</h3>
          <div className="space-y-3">
            {recentUpdates.map((update, index) => (
              <div key={index} className="p-3 bg-slate-700/50 rounded-lg">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-white text-sm font-medium">{update.update}</span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    update.impact === 'High' ? 'bg-red-500/20 text-red-400' :
                    update.impact === 'Medium' ? 'bg-amber-500/20 text-amber-400' :
                    'bg-emerald-500/20 text-emerald-400'
                  }`}>
                    {update.impact}
                  </span>
                </div>
                <span className="text-slate-400 text-xs">{update.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
        <h3 className="text-xl font-bold text-white mb-4">AI Learning Process</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">🔄</span>
            </div>
            <h4 className="text-white font-medium mb-2">Data Collection</h4>
            <p className="text-slate-400 text-sm">Continuous ingestion of transaction data and fraud patterns</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">🧠</span>
            </div>
            <h4 className="text-white font-medium mb-2">Model Training</h4>
            <p className="text-slate-400 text-sm">AI updates with new fraud patterns using federated learning</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">🚀</span>
            </div>
            <h4 className="text-white font-medium mb-2">Deployment</h4>
            <p className="text-slate-400 text-sm">Real-time model updates without service interruption</p>
          </div>
        </div>
      </div>
    </div>
  );
}