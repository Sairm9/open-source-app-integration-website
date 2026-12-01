/*
# Seed the app directory

1. Tables modified
- `apps`: inserts starter rows if each slug does not already exist (idempotent via ON CONFLICT DO NOTHING).
2. Notes
- Builtin sub-apps: notes, pomodoro, converter, community.
- External open-source apps: a few well-known projects as directory entries.
*/

INSERT INTO apps (slug, name, description, category, type, external_url, icon)
VALUES
  ('notes', 'Notes', 'Quick sticky notes with pinning and colors, saved for everyone.', 'Productivity', 'builtin', NULL, 'StickyNote'),
  ('pomodoro', 'Pomodoro Timer', 'Focus timer with work and break sessions and a session counter.', 'Productivity', 'builtin', NULL, 'Timer'),
  ('converter', 'Unit Converter', 'Convert length, weight and temperature units instantly.', 'Utilities', 'builtin', NULL, 'Ruler'),
  ('community', 'Community Board', 'Open guestbook where anyone can leave a public message.', 'Social', 'builtin', NULL, 'MessagesSquare'),
  ('github', 'GitHub', 'The place where open source lives. Host your code and collaborate.', 'Development', 'external', 'https://github.com', 'Github'),
  ('codeberg', 'Codeberg', 'Non-profit, community-led code hosting powered by Forgejo.', 'Development', 'external', 'https://codeberg.org', 'GitBranch'),
  ('librewolf', 'LibreWolf', 'Independent fork of Firefox focused on privacy and transparency.', 'Browsers', 'external', 'https://librewolf.net', 'Globe'),
  ('nextcloud', 'Nextcloud', 'Self-hosted files, calendar and collaboration platform.', 'Cloud', 'external', 'https://nextcloud.com', 'Cloud'),
  ('jitsi', 'Jitsi Meet', 'Free, open-source video conferencing with no account needed.', 'Communication', 'external', 'https://meet.jit.si', 'Video'),
  ('observable', 'Observable', 'Open notebooks for data visualization and exploratory coding.', 'Data', 'external', 'https://observablehq.com', 'BarChart3')
ON CONFLICT (slug) DO NOTHING;
