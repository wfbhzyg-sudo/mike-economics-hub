-- Run once inside a transaction as the identity DB owner. Bind the approved
-- user IDs and backfill explicit classes separately. No student seat is consumed.
CREATE TABLE IF NOT EXISTS portal_sso.trial_account (
  singleton boolean PRIMARY KEY DEFAULT true CHECK (singleton),
  student_id uuid NOT NULL UNIQUE REFERENCES econquest.users(id) ON DELETE CASCADE,
  owner_id uuid NOT NULL REFERENCES econquest.users(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS portal_sso.trial_classes (
  student_id uuid NOT NULL REFERENCES portal_sso.trial_account(student_id) ON DELETE CASCADE,
  managed_id uuid UNIQUE REFERENCES econquest.ap_classes(id) ON DELETE CASCADE,
  legacy_id uuid UNIQUE REFERENCES econquest.classes(id) ON DELETE CASCADE,
  joined_at timestamptz NOT NULL DEFAULT now(),
  CHECK (num_nonnulls(managed_id, legacy_id)=1)
);
CREATE OR REPLACE FUNCTION portal_sso.join_trial_class() RETURNS trigger
LANGUAGE plpgsql SET search_path=pg_catalog AS $$
BEGIN
  -- Core also creates an empty placeholder for new teachers.
  IF (TG_TABLE_NAME='classes' AND NEW.id=NEW.teacher_id AND NEW.name='Class 1')
     OR NEW.name ~* '(演示|验收|测试|沙盒|体验班|示范班|\m(demo|test(ing)?|sandbox|trial|qa)[0-9]*\M)'
     OR NOT EXISTS (SELECT FROM econquest.users WHERE id=NEW.teacher_id AND role='teacher'
                     AND username !~* '^(qa[._-]|trialteacher|demo|testteacher|sandbox)') THEN
    RETURN NEW;
  END IF;
  INSERT INTO portal_sso.trial_classes(student_id,managed_id,legacy_id)
    SELECT u.id,CASE WHEN TG_TABLE_NAME='ap_classes' THEN NEW.id END,
                CASE WHEN TG_TABLE_NAME='classes' THEN NEW.id END
    FROM portal_sso.trial_account a JOIN econquest.users u ON u.id=a.student_id
    WHERE u.role='student' AND u.username='trial' AND u.teacher_id=a.owner_id
    ON CONFLICT DO NOTHING;
  RETURN NEW;
END $$;
CREATE OR REPLACE TRIGGER join_trial_class AFTER INSERT ON econquest.ap_classes
  FOR EACH ROW EXECUTE FUNCTION portal_sso.join_trial_class();
CREATE OR REPLACE TRIGGER join_trial_class AFTER INSERT ON econquest.classes
  FOR EACH ROW EXECUTE FUNCTION portal_sso.join_trial_class();
