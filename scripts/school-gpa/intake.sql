-- The registrar and the external writer have separate lifecycles.
CREATE TABLE IF NOT EXISTS homework.school_score_policy (
  teacher_id text PRIMARY KEY,
  capture_from timestamptz NOT NULL,
  writes_allowed boolean NOT NULL DEFAULT false
);
CREATE TABLE IF NOT EXISTS homework.school_score_publication (
  teacher_id text NOT NULL,
  assignment_id text NOT NULL,
  observed_at timestamptz NOT NULL DEFAULT now(),
  result jsonb,
  PRIMARY KEY (teacher_id,assignment_id)
);
CREATE INDEX IF NOT EXISTS school_publication_unprocessed ON homework.school_score_publication
  (teacher_id,observed_at) WHERE result IS NULL;
CREATE TABLE IF NOT EXISTS homework.school_score_decision (
  event_id text PRIMARY KEY, teacher_id text NOT NULL, assignment_id text NOT NULL,
  student_id text NOT NULL, review_id text NOT NULL, correction_id text NOT NULL,
  decision text NOT NULL, revision integer NOT NULL, happened_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS school_score_decision_work ON homework.school_score_decision
  (teacher_id,assignment_id,happened_at);
CREATE UNIQUE INDEX IF NOT EXISTS school_score_sync_reserved_column ON homework.school_score_sync
  ((config->>'courseId'),(config->>'itemId')) WHERE config ? 'itemId';

CREATE OR REPLACE FUNCTION homework.capture_school_score_record() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog AS $$
DECLARE teacher text;
BEGIN
  IF NEW.kind='assignment' THEN
    teacher:=NEW.data->>'teacherId';
    IF TG_OP='UPDATE' THEN
      IF OLD.data->>'published'='true' AND
        (OLD.data->'classIds',OLD.data->'individualRecipients',OLD.data->'assessmentCategory',OLD.data->'scoreMode',OLD.data->'deletedAt')
        IS NOT DISTINCT FROM
        (NEW.data->'classIds',NEW.data->'individualRecipients',NEW.data->'assessmentCategory',NEW.data->'scoreMode',NEW.data->'deletedAt') THEN
        RETURN NULL;
      END IF;
    END IF;
    IF EXISTS(SELECT FROM homework.school_score_policy p WHERE p.teacher_id=teacher
       AND (CASE WHEN TG_OP='UPDATE' AND OLD.data->>'published' IS DISTINCT FROM 'true' THEN clock_timestamp()
                 ELSE coalesce(nullif(NEW.data->>'publishedAt','')::timestamptz,NEW.created) END)>=p.capture_from) THEN
      INSERT INTO homework.school_score_publication(teacher_id,assignment_id)
        VALUES(teacher,NEW.id) ON CONFLICT(teacher_id,assignment_id) DO UPDATE SET result=NULL;
    END IF;
  ELSE
    SELECT a.data->>'teacherId' INTO teacher FROM homework.records a WHERE a.id=NEW.data->>'assignmentId' AND a.kind='assignment';
    INSERT INTO homework.school_score_decision
      SELECT NEW.id,teacher,NEW.data->>'assignmentId',NEW.data->>'studentId',NEW.data->>'reviewId',
        NEW.data->>'correctionId',NEW.data->>'status',(NEW.data->>'revision')::int,NEW.created
      FROM homework.school_score_policy p WHERE p.teacher_id=teacher AND NEW.created>=p.capture_from
      ON CONFLICT DO NOTHING;
  END IF;
  RETURN NULL;
END $$;

CREATE OR REPLACE TRIGGER school_score_published AFTER INSERT OR UPDATE ON homework.records
  FOR EACH ROW WHEN (NEW.kind='assignment' AND NEW.data->>'published'='true')
  EXECUTE FUNCTION homework.capture_school_score_record();
CREATE OR REPLACE TRIGGER school_score_reviewed AFTER INSERT ON homework.records
  FOR EACH ROW WHEN (NEW.kind='correction-review-event' AND NEW.data->>'status' IN ('passed','revise','manual'))
  EXECUTE FUNCTION homework.capture_school_score_record();

DO $$ BEGIN
  IF EXISTS (SELECT FROM pg_roles WHERE rolname='homework_app') THEN
    GRANT SELECT ON homework.school_score_policy,homework.school_score_decision TO homework_app;
    GRANT SELECT, UPDATE(result) ON homework.school_score_publication TO homework_app;
    GRANT INSERT(id,config) ON homework.school_score_sync TO homework_app;
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS homework.school_score_event_receipt (
  binding_id text NOT NULL REFERENCES homework.school_score_sync(id),
  event_id text NOT NULL REFERENCES homework.school_score_decision(event_id),
  checked_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY(binding_id,event_id)
);
DO $$ BEGIN
  IF EXISTS (SELECT FROM pg_roles WHERE rolname='homework_app') THEN
    GRANT SELECT,INSERT(binding_id,event_id) ON homework.school_score_event_receipt TO homework_app;
  END IF;
END $$;
