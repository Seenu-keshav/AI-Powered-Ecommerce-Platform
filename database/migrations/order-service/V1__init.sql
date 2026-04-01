-- =========================================================================
-- Order Service — Initial Migration (V1)
-- =========================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ------------------------------------------------------
-- 1) Orders Table
-- Stores basic order info
-- ------------------------------------------------------
CREATE TABLE IF NOT EXISTS orders (
  id VARCHAR(64) PRIMARY KEY,
  user_id VARCHAR(64) NOT NULL,          -- from auth-service
  total_amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(32) DEFAULT 'pending',  -- pending, confirmed, shipped, delivered, cancelled
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);

-- ------------------------------------------------------
-- 2) Order Items Table
-- Stores products for each order
-- ------------------------------------------------------
CREATE TABLE IF NOT EXISTS order_items (
  id VARCHAR(64) PRIMARY KEY,
  order_id VARCHAR(64) NOT NULL,
  product_id VARCHAR(64) NOT NULL,       -- from product-service
  quantity INT DEFAULT 1,
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_order_items_product ON order_items(product_id);

-- ------------------------------------------------------
-- 3) Payment Info Table
-- Records payment attempts & status
-- ------------------------------------------------------
CREATE TABLE IF NOT EXISTS payments (
  id VARCHAR(64) PRIMARY KEY,
  order_id VARCHAR(64) NOT NULL,
  method VARCHAR(32) NOT NULL,           -- card, upi, cod
  amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(32) DEFAULT 'pending',  -- pending, success, failed
  reference VARCHAR(128) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE INDEX idx_payments_order ON payments(order_id);
CREATE INDEX idx_payments_status ON payments(status);

-- ------------------------------------------------------
-- 4) Order Status Logs
-- Tracks each status change for audit
-- ------------------------------------------------------
CREATE TABLE IF NOT EXISTS order_status_logs (
  id VARCHAR(64) PRIMARY KEY,
  order_id VARCHAR(64) NOT NULL,
  previous_status VARCHAR(32),
  new_status VARCHAR(32),
  changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_order_status_logs_order ON order_status_logs(order_id);

-- ------------------------------------------------------
SET FOREIGN_KEY_CHECKS = 1;
