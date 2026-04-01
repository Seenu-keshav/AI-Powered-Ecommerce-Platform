-- =========================================================================
-- Payment Service — Initial Migration (V1)
-- =========================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ------------------------------------------------------
-- 1) Payments Table
-- Tracks all payments made by users
-- ------------------------------------------------------
CREATE TABLE IF NOT EXISTS payments (
  id VARCHAR(64) PRIMARY KEY,
  order_id VARCHAR(64) NOT NULL,         -- from order-service
  user_id VARCHAR(64) NOT NULL,          -- from auth-service
  amount DECIMAL(10,2) NOT NULL,
  currency VARCHAR(8) DEFAULT 'USD',
  provider VARCHAR(64) NOT NULL,         -- Card, UPI, COD, etc.
  status VARCHAR(32) DEFAULT 'pending',  -- pending, success, failed
  reference VARCHAR(128) UNIQUE,         -- external payment reference
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

CREATE INDEX idx_payments_user ON payments(user_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_provider ON payments(provider);

-- ------------------------------------------------------
-- 2) Optional: Payment Logs (for audit/history)
-- ------------------------------------------------------
CREATE TABLE IF NOT EXISTS payment_logs (
  id VARCHAR(64) PRIMARY KEY,
  payment_id VARCHAR(64) NOT NULL,
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (payment_id) REFERENCES payments(id) ON DELETE CASCADE
);

CREATE INDEX idx_payment_logs_payment ON payment_logs(payment_id);

-- ------------------------------------------------------
SET FOREIGN_KEY_CHECKS = 1;

