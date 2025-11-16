export function AdvancedFeatures() {
  const features = [
    {
      title: 'AI Analysis',
      description: 'Machine learning algorithms analyze transaction patterns in real-time',
      icon: '🤖',
      stats: '99.7% Accuracy'
    },
    {
      title: 'Multi-Factor Authentication',
      description: 'Advanced security with SMS, biometric, and app-based verification',
      icon: '🔐',
      stats: '3-Layer Security'
    },
    {
      title: 'Continuous Learning',
      description: 'AI models adapt and improve with each transaction processed',
      icon: '📚',
      stats: '24/7 Learning'
    },
    {
      title: 'Industry Collaboration',
      description: 'Global fraud database sharing with financial institutions',
      icon: '🌐',
      stats: '500+ Partners'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {features.map((feature, index) => (
        <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
          <div className="text-4xl mb-4">{feature.icon}</div>
          <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
          <p className="text-gray-600 text-sm mb-4">{feature.description}</p>
          <div className="bg-indigo-50 px-3 py-1 rounded-full">
            <span className="text-indigo-600 font-medium text-sm">{feature.stats}</span>
          </div>
        </div>
      ))}
    </div>
  );
}