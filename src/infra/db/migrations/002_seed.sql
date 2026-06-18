INSERT INTO default_preferences (notification_type, channel, enabled) VALUES
  ('transactional', 'email', true),
  ('transactional', 'sms',   true),
  ('transactional', 'push',  true),
  ('marketing',     'email', false),
  ('marketing',     'sms',   false),
  ('marketing',     'push',  false)
ON CONFLICT DO NOTHING;

INSERT INTO global_policies (notification_type, channel, region, effect) VALUES
  ('marketing', 'sms', 'EU', 'deny')
ON CONFLICT DO NOTHING;