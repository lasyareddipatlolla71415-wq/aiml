// Mock API for analytics data
export const analyticsAPI = {
  async getKPIMetrics() {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      totalUsers: Math.floor(Math.random() * 1000) + 1200,
      activeUsers: Math.floor(Math.random() * 500) + 800,
      newSignups: Math.floor(Math.random() * 50) + 20,
      fraudDetected: Math.floor(Math.random() * 1000) + 12000,
      accuracyRate: (Math.random() * 5 + 95).toFixed(1),
      blockedAmount: (Math.random() * 2 + 8).toFixed(1)
    };
  },

  async getFraudTrends(timeRange: string) {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const dataPoints = timeRange === '1d' ? 24 : timeRange === '7d' ? 7 : 30;
    return Array.from({ length: dataPoints }, () => Math.floor(Math.random() * 20) + 80);
  },

  async getTransactionData() {
    await new Promise(resolve => setTimeout(resolve, 350));
    
    return Array.from({ length: 12 }, () => ({
      volume: Math.floor(Math.random() * 1000) + 1000,
      risk: Math.floor(Math.random() * 30) + 60
    }));
  },

  async getGeographicData() {
    await new Promise(resolve => setTimeout(resolve, 250));
    
    return [
      { region: 'North America', transactions: 45.2, fraud: 2.1, risk: 'Low' },
      { region: 'Europe', transactions: 28.7, fraud: 1.8, risk: 'Low' },
      { region: 'Asia Pacific', transactions: 18.9, fraud: 3.2, risk: 'Medium' },
      { region: 'Latin America', transactions: 4.8, fraud: 4.7, risk: 'High' },
      { region: 'Africa', transactions: 2.4, fraud: 6.1, risk: 'High' }
    ];
  }
};