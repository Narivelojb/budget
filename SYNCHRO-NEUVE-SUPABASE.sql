CREATE TABLE IF NOT EXISTS public.budget_data (user_id uuid PRIMARY KEY, payload jsonb NOT NULL DEFAULT '{}'::jsonb, updated_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE public.budget_data ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "budget_data_own" ON public.budget_data;
CREATE POLICY "budget_data_own" ON public.budget_data FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
GRANT ALL ON public.budget_data TO authenticated;
GRANT ALL ON public.budget_data TO service_role;
