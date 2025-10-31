-- Enable CRPs and Ward Heads to update their own locations
-- Drop existing restrictive policies
DROP POLICY IF EXISTS "CRP locations manageable by admins and managers" ON public.crp_locations;
DROP POLICY IF EXISTS "Ward head locations manageable by admins" ON public.ward_head_locations;

-- CRP Locations: Staff can update their own location
CREATE POLICY "CRPs can update own location"
  ON public.crp_locations FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "CRPs can insert own location"
  ON public.crp_locations FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

-- Management can still manage all CRP locations
CREATE POLICY "Management can manage all CRP locations"
  ON public.crp_locations FOR ALL
  TO authenticated
  USING (
    has_role(auth.uid(), 'ADMIN'::app_role) OR
    has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
  )
  WITH CHECK (
    has_role(auth.uid(), 'ADMIN'::app_role) OR
    has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
  );

-- Ward Head Locations: Ward heads can update their own location
CREATE POLICY "Ward heads can update own location"
  ON public.ward_head_locations FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Ward heads can insert own location"
  ON public.ward_head_locations FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

-- Management can still manage all ward head locations
CREATE POLICY "Management can manage all ward head locations"
  ON public.ward_head_locations FOR ALL
  TO authenticated
  USING (has_role(auth.uid(), 'ADMIN'::app_role))
  WITH CHECK (has_role(auth.uid(), 'ADMIN'::app_role));