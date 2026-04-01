-- =========================================================================
-- Notification Service — Initial Migration (V1)
-- =========================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ------------------------------------------------------
-- 1) Notifications Table
-- Stores all sent (or pending) notifications
-- ------------------------------------------------------
CREATE TABLE IF NOT EXISTS notifications (
  id VARCHAR(64) PRIMARY KEY,
  user_id VARCHAR(64) NOT NULL,                -- from auth-service
  title VARCHAR(255) NOT NULL,
  message TEXT,
  type VARCHAR(64) NOT NULL,                   -- order_update, promo, alert, ai_recommendation
  status VARCHAR(32) DEFAULT 'pending',        -- pending, sent, failed, read
  channel VARCHAR(32) NOT NULL,                -- email, sms, push, inapp
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  sent_at TIMESTAMP NULL,
  read_at TIMESTAMP NULL
);

CREATE INDEX idx_notif_user ON notifications(user_id);
CREATE INDEX idx_notif_status ON notifications(status);
CREATE INDEX idx_notif_type ON notifications(type);


-- ------------------------------------------------------
-- 2) Notification Templates
-- Predefined templates for email / SMS / push
-- ------------------------------------------------------
CREATE TABLE IF NOT EXISTS notification_templates (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(128) NOT NULL,             -- e.g., ORDER_PLACED
  type VARCHAR(32) NOT NULL,              -- email/sms/push
  subject VARCHAR(255) NULL,
  body TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE UNIQUE INDEX idx_notif_template_name ON notification_templates(name);


-- ------------------------------------------------------
-- 3) Notification Channel Preferences
-- Which user wants which type of notifications
-- ------------------------------------------------------
CREATE TABLE IF NOT EXISTS notification_channels (
  id VARCHAR(64) PRIMARY KEY,
  user_id VARCHAR(64) NOT NULL,
  email_enabled BOOLEAN DEFAULT TRUE,
  sms_enabled BOOLEAN DEFAULT FALSE,
  push_enabled BOOLEAN DEFAULT TRUE,
  inapp_enabled BOOLEAN DEFAULT TRUE,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_notif_channel_user ON notification_channels(user_id);


-- ------------------------------------------------------
-- 4) Delivery Logs
-- Logs each attempt to deliver a notification
-- ------------------------------------------------------
CREATE TABLE IF NOT EXISTS notification_logs (
  id VARCHAR(64) PRIMARY KEY,
  notification_id VARCHAR(64) NOT NULL,
  status VARCHAR(32) NOT NULL,             -- success, failed
  response TEXT NULL,
  attempted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_logs_notification ON notification_logs(notification_id);

-- ------------------------------------------------------
SET FOREIGN_KEY_CHECKS = 1;

