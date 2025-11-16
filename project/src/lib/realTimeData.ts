// Real-time data generator for fraud detection
export class RealTimeDataService {
  private static instance: RealTimeDataService;
  private listeners: ((data: any) => void)[] = [];
  private interval: NodeJS.Timeout | null = null;

  static getInstance() {
    if (!RealTimeDataService.instance) {
      RealTimeDataService.instance = new RealTimeDataService();
    }
    return RealTimeDataService.instance;
  }

  subscribe(callback: (data: any) => void) {
    this.listeners.push(callback);
    if (this.listeners.length === 1) {
      this.startGenerating();
    }
  }

  unsubscribe(callback: (data: any) => void) {
    this.listeners = this.listeners.filter(cb => cb !== callback);
    if (this.listeners.length === 0) {
      this.stopGenerating();
    }
  }

  private startGenerating() {
    this.interval = setInterval(() => {
      const data = this.generateRealTimeData();
      this.listeners.forEach(callback => callback(data));
    }, 2000); // Update every 2 seconds
  }

  private stopGenerating() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }

  private generateRealTimeData() {
    const locations = ['New York', 'California', 'Texas', 'Florida', 'Illinois', 'Washington'];
    const devices = ['iPhone', 'Android', 'Web', 'iPad', 'Desktop'];
    const fraudTypes = ['Card Testing', 'Account Takeover', 'Identity Theft', 'Synthetic Identity'];
    
    const transaction = {
      id: Date.now().toString(),
      transaction_id: `TXN${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      amount: Math.floor(Math.random() * 5000) + 10,
      location: locations[Math.floor(Math.random() * locations.length)],
      device: devices[Math.floor(Math.random() * devices.length)],
      ip_address: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      risk_score: Math.floor(Math.random() * 100),
      timestamp: new Date().toISOString(),
      user_email: `user${Math.floor(Math.random() * 1000)}@example.com`
    };

    // Determine status based on risk score
    if (transaction.risk_score > 80) {
      transaction.status = 'blocked';
      transaction.fraud_type = fraudTypes[Math.floor(Math.random() * fraudTypes.length)];
    } else if (transaction.risk_score > 60) {
      transaction.status = 'flagged';
      transaction.fraud_type = fraudTypes[Math.floor(Math.random() * fraudTypes.length)];
    } else {
      transaction.status = 'approved';
    }

    return {
      transaction,
      metrics: {
        flagged_transactions: Math.floor(Math.random() * 50) + 10,
        prevented_fraud_amount: Math.floor(Math.random() * 100000) + 5000,
        ai_accuracy: 95 + Math.random() * 4,
        response_time: 0.8 + Math.random() * 1.2
      }
    };
  }
}