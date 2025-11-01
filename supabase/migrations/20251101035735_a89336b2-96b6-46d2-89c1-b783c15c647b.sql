-- Add RLS policies for training_participation table
CREATE POLICY "Training participation readable by authenticated users"
  ON public.training_participation
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Training participation manageable by staff"
  ON public.training_participation
  FOR ALL
  TO authenticated
  USING (
    has_role(auth.uid(), 'ADMIN'::app_role) OR 
    has_role(auth.uid(), 'PROJECT_MANAGER'::app_role) OR
    has_role(auth.uid(), 'WARD_COORDINATOR'::app_role)
  )
  WITH CHECK (
    has_role(auth.uid(), 'ADMIN'::app_role) OR 
    has_role(auth.uid(), 'PROJECT_MANAGER'::app_role) OR
    has_role(auth.uid(), 'WARD_COORDINATOR'::app_role)
  );

COMMENT ON POLICY "Training participation readable by authenticated users" ON public.training_participation IS 'All authenticated users can view training participation records';
COMMENT ON POLICY "Training participation manageable by staff" ON public.training_participation IS 'Only staff roles can insert, update, or delete training participation records';