export function FraudDistributionChart() {
  const fraudTypes = [
    { name: 'Credit Card Fraud', value: 35, color: '#ef4444' },
    { name: 'Identity Theft', value: 25, color: '#f97316' },
    { name: 'Account Takeover', value: 20, color: '#eab308' },
    { name: 'Synthetic Identity', value: 12, color: '#22c55e' },
    { name: 'Other', value: 8, color: '#6366f1' },
  ];

  const total = fraudTypes.reduce((sum, type) => sum + type.value, 0);
  let currentAngle = 0;

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h3 className="text-lg font-semibold mb-4">Fraud Types Distribution</h3>
      <div className="flex items-center justify-center">
        <div className="relative w-48 h-48">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {fraudTypes.map((type, index) => {
              const percentage = (type.value / total) * 100;
              const angle = (percentage / 100) * 360;
              const x1 = 50 + 40 * Math.cos((currentAngle * Math.PI) / 180);
              const y1 = 50 + 40 * Math.sin((currentAngle * Math.PI) / 180);
              const x2 = 50 + 40 * Math.cos(((currentAngle + angle) * Math.PI) / 180);
              const y2 = 50 + 40 * Math.sin(((currentAngle + angle) * Math.PI) / 180);
              
              const largeArc = angle > 180 ? 1 : 0;
              const pathData = `M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`;
              
              currentAngle += angle;
              
              return (
                <path
                  key={index}
                  d={pathData}
                  fill={type.color}
                  className="hover:opacity-80 transition-opacity"
                />
              );
            })}
          </svg>
        </div>
        
        <div className="ml-8 space-y-2">
          {fraudTypes.map((type, index) => (
            <div key={index} className="flex items-center">
              <div
                className="w-4 h-4 rounded mr-2"
                style={{ backgroundColor: type.color }}
              />
              <span className="text-sm">{type.name}</span>
              <span className="ml-auto text-sm font-medium">{type.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}