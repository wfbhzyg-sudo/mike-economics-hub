-- Apply explicitly before enabling a school pilot. Existing homework tables are untouched.
CREATE TABLE IF NOT EXISTS homework.school_score_sync (
  id text PRIMARY KEY,
  config jsonb NOT NULL,
  state jsonb NOT NULL DEFAULT '{}',
  enabled boolean NOT NULL DEFAULT false,
  checked_at timestamptz,
  result jsonb
);
CREATE UNIQUE INDEX IF NOT EXISTS school_score_sync_binding ON homework.school_score_sync
  ((config->>'teacherId'), (config->>'courseId'), (config->>'assignmentId'));
CREATE UNIQUE INDEX IF NOT EXISTS school_score_sync_item ON homework.school_score_sync
  ((config->>'courseId'), (state->>'item')) WHERE state ? 'item';

-- In production the migration owner and the Portal runtime use different roles.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'homework_app') THEN
    GRANT SELECT, UPDATE (state, result, checked_at)
      ON homework.school_score_sync TO homework_app;
  END IF;
END $$;
