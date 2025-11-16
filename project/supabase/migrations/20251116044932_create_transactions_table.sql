/*
  # Create Transactions Table for Fraud Detection

  ## Overview
  Creates the main transactions table to store payment transaction data for fraud detection analysis.

  ## New Tables
  - `transactions`
    - `id` (uuid, primary key) - Unique identifier
    - `transaction_id` (text) - Human-readable transaction ID
    - `amount` (decimal) - Transaction amount
    - `location` (text) - Transaction location
    - `device` (text) - Device used for transaction
    - `ip_address` (text) - IP address of transaction
    - `risk_score` (integer) - AI-calculated risk score (0-100)
    - `status` (text) - Transaction status (flagged, approved, blocked)
    - `fraud_type` (text, nullable) - Type of fraud detected
    - `timestamp` (timestamptz) - Transaction timestamp
    - `user_email` (text) - User email address
    - `created_at` (timestamptz) - Record creation time

  ## Security
  - Enable RLS on transactions table
  - Add policy for public read access (for demo purposes)
  - Add policy for authenticated insert access
*/

CREATE TABLE IF NOT EXISTS transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  transaction_id text NOT NULL,
  amount decimal NOT NULL,
  location text NOT NULL,
  device text NOT NULL,
  ip_address text NOT NULL,
  risk_score integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'approved',
  fraud_type text,
  timestamp timestamptz DEFAULT now(),
  user_email text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to transactions"
  ON transactions
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow authenticated insert to transactions"
  ON transactions
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated update to transactions"
  ON transactions
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_transactions_status ON transactions(status);
CREATE INDEX IF NOT EXISTS idx_transactions_timestamp ON transactions(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_risk_score ON transactions(risk_score DESC);
