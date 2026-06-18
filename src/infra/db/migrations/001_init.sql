CREATE TABLE IF NOT EXISTS default_preferences (
  notification_type TEXT NOT NULL,
  channel           TEXT NOT NULL,
  enabled           BOOLEAN NOT NULL,
  PRIMARY KEY (notification_type, channel)
);

CREATE TABLE IF NOT EXISTS user_settings (
  user_id           TEXT PRIMARY KEY,
  timezone          TEXT NOT NULL DEFAULT 'UTC',
  quiet_hours_start TIME,
  quiet_hours_end   TIME,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_preferences (
  user_id           TEXT NOT NULL,
  notification_type TEXT NOT NULL,
  channel           TEXT NOT NULL,
  enabled           BOOLEAN NOT NULL,
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, notification_type, channel)
);

CREATE TABLE IF NOT EXISTS global_policies (
  notification_type TEXT NOT NULL,
  channel           TEXT NOT NULL,
  region            TEXT NOT NULL,
  effect            TEXT NOT NULL DEFAULT 'deny',
  PRIMARY KEY (notification_type, channel, region)
);