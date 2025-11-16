import { Brain, Fingerprint, TrendingUp, Globe } from 'lucide-react';

export function FeatureCards() {
  const features = [
    {
      icon: Brain,
      title: 'AI + Behavioral Analysis',
      description: 'Track user behavior with 70+ risk factors processed simultaneously',
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
    },
    {
      icon: Fingerprint,
      title: 'Multi-Factor Authentication',
      description: 'Biometric verification and OTP for high-value transactions',
      color: 'text-violet-400',
      bgColor: 'bg-violet-500/10',
    },
    {
      icon: TrendingUp,
      title: 'Continuous Learning',
      description: 'AI updates with new fraud patterns using federated learning',
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
    },
    {
      icon: Globe,
      title: 'Industry Collaboration',
      description: 'Shared global database of blacklisted accounts and IPs',
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10',
    },
  ];

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold text-white mb-6">Advanced Features</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-slate-600 transition-all hover:transform hover:scale-105"
          >
            <div className={`${feature.bgColor} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
              <feature.icon className={`w-6 h-6 ${feature.color}`} />
            </div>
            <h3 className="text-white font-bold mb-2">{feature.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
