-- =========================================================================
-- Cart Service — Initial Migration (V1)
-- Tables:
--   1) carts
--   2) cart_items
--   3) wishlists
--   4) wishlist_items
--   5) cart_events (logging)
-- =========================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- -------------------------------------------------
-- 1) Carts (user → cart)
-- -------------------------------------------------
CREATE TABLE IF NOT EXISTS carts (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id VARCHAR(64) NOT NULL,       -- user from auth-service
  status VARCHAR(32) DEFAULT 'active', -- active, abandoned, checked_out
  total_items INT DEFAULT 0,
  total_amount DECIMAL(12,2) DEFAULT 0.00,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT NULL,
  UNIQUE KEY ux_user_cart (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX IF NOT EXISTS idx_cart_user ON carts(user_id);

-- -------------------------------------------------
-- 2) Cart Items
-- -------------------------------------------------
CREATE TABLE IF NOT EXISTS cart_items (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  cart_id BIGINT NOT NULL,
  product_id VARCHAR(64) NOT NULL,
  quantity INT DEFAULT 1,
  price DECIMAL(12,2) DEFAULT 0.00,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_ci_cart FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX IF NOT EXISTS idx_ci_cart ON cart_items(cart_id);
CREATE INDEX IF NOT EXISTS idx_ci_product ON cart_items(product_id);

-- -------------------------------------------------
-- 3) Wishlists (user → wishlist)
-- -------------------------------------------------
CREATE TABLE IF NOT EXISTS wishlists (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id VARCHAR(64) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY ux_user_wishlist (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX IF NOT EXISTS idx_wl_user ON wishlists(user_id);

-- -------------------------------------------------
-- 4) Wishlist Items
-- -------------------------------------------------
CREATE TABLE IF NOT EXISTS wishlist_items (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  wishlist_id BIGINT NOT NULL,
  product_id VARCHAR(64) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY ux_wishlist_product (wishlist_id, product_id),
  CONSTRAINT fk_wli_wl FOREIGN KEY (wishlist_id) REFERENCES wishlists(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX IF NOT EXISTS idx_wli_wishlist ON wishlist_items(wishlist_id);

-- -------------------------------------------------
-- 5) Cart Events (logging)
-- -------------------------------------------------
CREATE TABLE IF NOT EXISTS cart_events (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id VARCHAR(64) NOT NULL,
  cart_id BIGINT NULL,
  product_id VARCHAR(64) NULL,
  event_type VARCHAR(64) NOT NULL,  -- add_item, remove_item, update_qty, clear_cart
  old_value JSON NULL,
  new_value JSON NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_ce_cart FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX IF NOT EXISTS idx_ce_user ON cart_events(user_id);
CREATE INDEX IF NOT EXISTS idx_ce_cart ON cart_events(cart_id);
CREATE INDEX IF NOT EXISTS idx_ce_event ON cart_events(event_type);

-- -------------------------------------------------
-- Finalize
-- -------------------------------------------------
SET FOREIGN_KEY_CHECKS = 1;
