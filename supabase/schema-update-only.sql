-- Update Only: Drop and Recreate Policies
-- Run this if you already have tables but policies are causing errors

-- Drop all existing policies
DROP POLICY IF EXISTS "Users can view their own profile" ON public.users;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.users;
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.users;
DROP POLICY IF EXISTS "Employers can view applicant profiles" ON public.users;
DROP POLICY IF EXISTS "Anyone can view users" ON public.users;

DROP POLICY IF EXISTS "Anyone can view open jobs" ON public.jobs;
DROP POLICY IF EXISTS "Employers can view their own jobs" ON public.jobs;
DROP POLICY IF EXISTS "Employers can insert jobs" ON public.jobs;
DROP POLICY IF EXISTS "Employers can update their own jobs" ON public.jobs;
DROP POLICY IF EXISTS "Employers can delete their own jobs" ON public.jobs;

DROP POLICY IF EXISTS "Youth can view their own applications" ON public.applications;
DROP POLICY IF EXISTS "Employers can view applications for their jobs" ON public.applications;
DROP POLICY IF EXISTS "Youth can create applications" ON public.applications;
DROP POLICY IF EXISTS "Employers can update application status" ON public.applications;

-- Recreate policies
-- Users policies
CREATE POLICY "Users can view their own profile"
  ON public.users FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.users FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
  ON public.users FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Employers can view applicant profiles"
  ON public.users FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.applications a
      JOIN public.jobs j ON a.job_id = j.id
      WHERE a.user_id = users.id
      AND j.employer_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can view users"
  ON public.users FOR SELECT
  USING (true);

-- Jobs policies
CREATE POLICY "Anyone can view open jobs"
  ON public.jobs FOR SELECT
  USING (status = 'open');

CREATE POLICY "Employers can view their own jobs"
  ON public.jobs FOR SELECT
  USING (employer_id = auth.uid());

CREATE POLICY "Employers can insert jobs"
  ON public.jobs FOR INSERT
  WITH CHECK (employer_id = auth.uid());

CREATE POLICY "Employers can update their own jobs"
  ON public.jobs FOR UPDATE
  USING (employer_id = auth.uid());

CREATE POLICY "Employers can delete their own jobs"
  ON public.jobs FOR DELETE
  USING (employer_id = auth.uid());

-- Applications policies
CREATE POLICY "Youth can view their own applications"
  ON public.applications FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Employers can view applications for their jobs"
  ON public.applications FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.jobs
      WHERE jobs.id = applications.job_id
      AND jobs.employer_id = auth.uid()
    )
  );

CREATE POLICY "Youth can create applications"
  ON public.applications FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Employers can update application status"
  ON public.applications FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.jobs
      WHERE jobs.id = applications.job_id
      AND jobs.employer_id = auth.uid()
    )
  );

