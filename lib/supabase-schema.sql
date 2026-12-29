-- Supabase SQL Schema for MinderUBI Candidates Dashboard
-- Run this in your Supabase SQL Editor

-- 1. Create candidates table (if not already created)
CREATE TABLE IF NOT EXISTS public.candidates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL DEFAULT 'Non spécifié',
  service_type TEXT NOT NULL,
  budget TEXT NOT NULL,
  study_level TEXT NOT NULL,
  email TEXT NOT NULL,
  whatsapp TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'contacted', 'in_progress', 'completed', 'rejected')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Ensure full_name exists on older tables
ALTER TABLE public.candidates
  ADD COLUMN IF NOT EXISTS full_name TEXT NOT NULL DEFAULT 'Non spécifié';

-- Indexes
CREATE INDEX IF NOT EXISTS idx_candidates_status ON public.candidates(status);
CREATE INDEX IF NOT EXISTS idx_candidates_created_at ON public.candidates(created_at DESC);

-- 2. Table & schema privileges (required for anon form submissions & admin dashboard)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT INSERT ON TABLE public.candidates TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.candidates TO authenticated;

-- 3. Enable Row Level Security
ALTER TABLE public.candidates ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow anonymous insert" ON public.candidates;
CREATE POLICY "Allow anonymous insert" ON public.candidates
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Allow authenticated read" ON public.candidates;
CREATE POLICY "Allow authenticated read" ON public.candidates
  FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "Allow authenticated update" ON public.candidates;
CREATE POLICY "Allow authenticated update" ON public.candidates
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Allow authenticated delete" ON public.candidates;
CREATE POLICY "Allow authenticated delete" ON public.candidates
  FOR DELETE
  TO authenticated
  USING (true);

-- 4. Safe duplicate check RPC (avoids exposing candidate emails/phones to anon SELECT)
CREATE OR REPLACE FUNCTION public.check_candidate_exists(
  p_email TEXT,
  p_whatsapp TEXT
)
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM public.candidates
    WHERE LOWER(email) = LOWER(TRIM(p_email))
  ) THEN
    RETURN 'email';
  END IF;

  IF p_whatsapp IS NOT NULL AND TRIM(p_whatsapp) <> '' AND EXISTS (
    SELECT 1 FROM public.candidates
    WHERE whatsapp = TRIM(p_whatsapp)
  ) THEN
    RETURN 'whatsapp';
  END IF;

  RETURN NULL;
END;
$$;

REVOKE ALL ON FUNCTION public.check_candidate_exists(TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.check_candidate_exists(TEXT, TEXT) TO anon, authenticated;

-- 5. Updated_at trigger
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = TIMEZONE('utc', NOW());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_candidates_updated_at ON public.candidates;
CREATE TRIGGER update_candidates_updated_at
  BEFORE UPDATE ON public.candidates
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();
