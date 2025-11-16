export interface Transaction {
  id: string;
  transaction_id: string;
  amount: number;
  location: string;
  device: string;
  ip_address: string;
  risk_score: number;
  status: 'flagged' | 'approved' | 'blocked';
  fraud_type?: string;
  timestamp: string;
  user_email: string;
}

export interface FraudMetrics {
  flagged_transactions: number;
  prevented_fraud_amount: number;
  ai_accuracy: number;
  response_time: number;
}

export interface FraudType {
  type: string;
  count: number;
  percentage: number;
}
