-- =========================================================================
-- Search Service — Initial Migration (V1)
-- =========================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ------------------------------------------------------
-- 1) Search Logs Table
-- Tracks all user search queries
-- ------------------------------------------------------
CREATE TABLE IF NOT EXISTS search_logs (
  id VARCHAR(64) PRIMARY KEY,
  user_id VARCHAR(64) NOT NULL,
  query TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_search_logs_user ON search_logs(user_id);
CREATE INDEX idx_search_logs_query ON search_logs(query(100));

-- ------------------------------------------------------
-- 2) Search Index Table
-- Optional: Preprocessed searchable product data
-- ------------------------------------------------------
CREATE TABLE IF NOT EXISTS search_index (
  id VARCHAR(64) PRIMARY KEY,
  product_id VARCHAR(64) NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  tags TEXT,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE INDEX idx_search_index_name ON search_index(name(100));
CREATE INDEX idx_search_index_tags ON search_index(tags(100));

-- ------------------------------------------------------
SET FOREIGN_KEY_CHECKS = 1;
