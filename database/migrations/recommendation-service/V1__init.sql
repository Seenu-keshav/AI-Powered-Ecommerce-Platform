-- =========================================================================
-- Recommendation Service — Initial Migration (V1)
-- =========================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ------------------------------------------------------
-- 1) Recommendation Logs Table
-- Tracks recommended content shown to users
-- ------------------------------------------------------
CREATE TABLE IF NOT EXISTS recommendation_logs (
  id VARCHAR(64) PRIMARY KEY,
  user_id VARCHAR(64) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_recommendation_logs_user ON recommendation_logs(user_id);

-- ------------------------------------------------------
-- 2) Product Embedding Vectors Table
-- Stores AI embeddings for recommendations
-- ------------------------------------------------------
CREATE TABLE IF NOT EXISTS embedding_vectors (
  id VARCHAR(64) PRIMARY KEY,
  product_id VARCHAR(64) NOT NULL,
  vector TEXT NOT NULL,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE INDEX idx_embedding_vectors_product ON embedding_vectors(product_id);

-- ------------------------------------------------------
-- 3) User Interaction / Search Logs Table
-- Tracks user search history for recommendations
-- ------------------------------------------------------
CREATE TABLE IF NOT EXISTS search_logs (
  id VARCHAR(64) PRIMARY KEY,
  user_id VARCHAR(64) NOT NULL,
  query TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_search_logs_user ON search_logs(user_id);

-- ------------------------------------------------------
-- 4) Image Tags Table (optional for visual recommendations)
-- ------------------------------------------------------
CREATE TABLE IF NOT EXISTS image_tags (
  id VARCHAR(64) PRIMARY KEY,
  product_id VARCHAR(64) NOT NULL,
  image_url VARCHAR(512) NOT NULL,
  tag VARCHAR(64) NOT NULL,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE INDEX idx_image_tags_product ON image_tags(product_id);
CREATE INDEX idx_image_tags_tag ON image_tags(tag);

-- ------------------------------------------------------
SET FOREIGN_KEY_CHECKS = 1;
