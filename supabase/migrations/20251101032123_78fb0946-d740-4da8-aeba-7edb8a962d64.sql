-- Fix RLS policies for baseline_surveys table to add geographic access controls
DROP POLICY IF EXISTS "Baseline surveys readable by authenticated users" ON public.baseline_surveys;

-- Admins and managers can read all baseline surveys
CREATE POLICY "Admins and managers can read all baseline surveys"
  ON public.baseline_surveys
  FOR SELECT
  USING (
    has_role(auth.uid(), 'ADMIN'::app_role) OR 
    has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
  );

-- Ward coordinators and CRPs can only read surveys for SHGs in their assigned zone/ward
CREATE POLICY "Staff can read surveys in their assigned zone"
  ON public.baseline_surveys
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.shgs
      JOIN public.profiles ON profiles.id = auth.uid()
      WHERE shgs.id = baseline_surveys.shg_id
        AND (
          (profiles.zone_assigned IS NOT NULL AND shgs.zone = profiles.zone_assigned)
          OR
          (profiles.ward_assigned IS NOT NULL AND shgs.ward = profiles.ward_assigned)
        )
    )
  );

-- Fix RLS policies for members table to add geographic access controls
DROP POLICY IF EXISTS "Members readable by authenticated users" ON public.members;

-- Admins and managers can read all members
CREATE POLICY "Admins and managers can read all members"
  ON public.members
  FOR SELECT
  USING (
    has_role(auth.uid(), 'ADMIN'::app_role) OR 
    has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
  );

-- Ward coordinators and CRPs can only read members from SHGs in their assigned zone/ward
CREATE POLICY "Staff can read members in their assigned zone"
  ON public.members
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.shgs
      JOIN public.profiles ON profiles.id = auth.uid()
      WHERE shgs.id = members.shg_id
        AND (
          (profiles.zone_assigned IS NOT NULL AND shgs.zone = profiles.zone_assigned)
          OR
          (profiles.ward_assigned IS NOT NULL AND shgs.ward = profiles.ward_assigned)
        )
    )
  );