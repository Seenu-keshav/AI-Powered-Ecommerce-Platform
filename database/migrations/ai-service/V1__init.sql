-- ===========================================================
-- AI SERVICE + AI ASSISTANT SERVICE MERGED MIGRATION (V1)
-- ===========================================================

-- 1) Stores AI recommendation logs
CREATE TABLE IF NOT EXISTS recommendation_logs (
  id VARCHAR(64) PRIMARY KEY,
  user_id VARCHAR(64) NOT NULL,
  content TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_reco_user ON recommendation_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_reco_created ON recommendation_logs(created_at);


-- 2) Product image tagging table
CREATE TABLE IF NOT EXISTS image_tags (
  id VARCHAR(64) PRIMARY KEY,
  product_id VARCHAR(64) NOT NULL,
  image_url VARCHAR(512) NOT NULL,
  tag VARCHAR(64) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_image_product ON image_tags(product_id);
CREATE INDEX IF NOT EXISTS idx_image_tag ON image_tags(tag);


-- 3) Search logs from AI / Search service
CREATE TABLE IF NOT EXISTS search_logs (
  id VARCHAR(64) PRIMARY KEY,
  user_id VARCHAR(64) NOT NULL,
  query TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_search_user ON search_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_search_created ON search_logs(created_at);


-- 4) Vector embeddings for product AI
CREATE TABLE IF NOT EXISTS embedding_vectors (
  id VARCHAR(64) PRIMARY KEY,
  product_id VARCHAR(64) NOT NULL,
  vector TEXT  -- stored as JSON or comma-separated vector
);

CREATE INDEX IF NOT EXISTS idx_embedding_product ON embedding_vectors(product_id);

    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    query TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);