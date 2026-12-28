CREATE TABLE public.favorites (
  user_id uuid NOT NULL,
  kind text NOT NULL CHECK (kind IN ('karikatur', 'deney')),
  item_id text NOT NULL CHECK (char_length(item_id) BETWEEN 1 AND 80),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, kind, item_id)
);
GRANT SELECT, INSERT, DELETE ON public.favorites TO authenticated;
GRANT ALL ON public.favorites TO service_role;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Students read own favorites" ON public.favorites FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY "Students add own favorites" ON public.favorites FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Students remove own favorites" ON public.favorites FOR DELETE TO authenticated USING (user_id = (select auth.uid()));

CREATE TABLE public.notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  kind text NOT NULL CHECK (kind IN ('karikatur', 'deney')),
  item_id text NOT NULL CHECK (char_length(item_id) BETWEEN 1 AND 80),
  text text NOT NULL CHECK (char_length(text) BETWEEN 1 AND 500),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX notes_user_created_idx ON public.notes (user_id, created_at DESC);
GRANT SELECT, INSERT, DELETE ON public.notes TO authenticated;
GRANT ALL ON public.notes TO service_role;
ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Students read own notes" ON public.notes FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY "Students add own notes" ON public.notes FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Students delete own notes" ON public.notes FOR DELETE TO authenticated USING (user_id = (select auth.uid()));

CREATE TABLE public.progress (
  user_id uuid NOT NULL,
  kind text NOT NULL CHECK (kind IN ('karikatur', 'deney')),
  item_id text NOT NULL CHECK (char_length(item_id) BETWEEN 1 AND 80),
  first_try boolean NOT NULL DEFAULT false,
  completed_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, kind, item_id)
);
GRANT SELECT, INSERT ON public.progress TO authenticated;
GRANT ALL ON public.progress TO service_role;
ALTER TABLE public.progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Students read own progress" ON public.progress FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY "Students add own progress" ON public.progress FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));

CREATE TABLE public.student_settings (
  user_id uuid PRIMARY KEY,
  grade smallint CHECK (grade BETWEEN 5 AND 8),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.student_settings TO authenticated;
GRANT ALL ON public.student_settings TO service_role;
ALTER TABLE public.student_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Students read own settings" ON public.student_settings FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY "Students add own settings" ON public.student_settings FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Students update own settings" ON public.student_settings FOR UPDATE TO authenticated USING (user_id = (select auth.uid())) WITH CHECK (user_id = (select auth.uid()));