-- =========================================================================
-- Inventory Service — Initial Migration (V1)
-- =========================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- -------------------------------------------------
-- 1) Main Inventory Table (per product stock)
-- -------------------------------------------------
CREATE TABLE IF NOT EXISTS inventory_items (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  product_id VARCHAR(64) NOT NULL,       -- from product-service
  sku VARCHAR(64) NULL,
  total_stock INT DEFAULT 0,
  reserved_stock INT DEFAULT 0,          -- items locked in carts or pending orders
  available_stock INT DEFAULT 0,         -- computed: total_stock - reserved_stock
  reorder_level INT DEFAULT 10,
  is_active BOOLEAN DEFAULT TRUE,
  updated_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  UNIQUE KEY ux_product (product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX idx_inv_product ON inventory_items(product_id);


-- -------------------------------------------------
-- 2) Inventory Movements Log
-- -------------------------------------------------
CREATE TABLE IF NOT EXISTS inventory_movements (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  product_id VARCHAR(64) NOT NULL,
  movement_type VARCHAR(32) NOT NULL,  -- IN, OUT, RETURN, DAMAGE, ADJUST
  quantity INT NOT NULL,
  reference_id VARCHAR(64) NULL,       -- order_id, purchase_id, admin_id
  note TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX idx_mov_product ON inventory_movements(product_id);
CREATE INDEX idx_mov_type ON inventory_movements(movement_type);


-- -------------------------------------------------
-- 3) Warehouses
-- -------------------------------------------------
CREATE TABLE IF NOT EXISTS warehouses (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(128) NOT NULL,
  location VARCHAR(255) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- -------------------------------------------------
-- 4) Warehouse-wise Stock
-- -------------------------------------------------
CREATE TABLE IF NOT EXISTS warehouse_stock (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  warehouse_id BIGINT NOT NULL,
  product_id VARCHAR(64) NOT NULL,
  quantity INT DEFAULT 0,
  updated_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  UNIQUE KEY ux_wh_product (warehouse_id, product_id),

  CONSTRAINT fk_ws_wh FOREIGN KEY (warehouse_id)
    REFERENCES warehouses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX idx_ws_product ON warehouse_stock(product_id);


-- -------------------------------------------------
-- 5) Restock Requests (Auto or Admin Triggered)
-- -------------------------------------------------
CREATE TABLE IF NOT EXISTS restock_requests (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  product_id VARCHAR(64) NOT NULL,
  requested_qty INT NOT NULL,
  status VARCHAR(32) DEFAULT 'pending', -- pending, approved, ordered, completed
  created_by VARCHAR(64) NULL,          -- admin/user/AI
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX idx_rr_product ON restock_requests(product_id);
CREATE INDEX idx_rr_status ON restock_requests(status);

-- -------------------------------------------------
SET FOREIGN_KEY_CHECKS = 1;
