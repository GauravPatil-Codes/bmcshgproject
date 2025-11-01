-- Fix SHG table RLS policies to add geographic access controls
-- This prevents cross-zone access to sensitive financial data

-- Remove existing overly permissive policy
DROP POLICY IF EXISTS "SHGs readable by authenticated users" ON public.shgs;

-- Add admin/manager access - they can see all SHGs
CREATE POLICY "Admins and managers can read all SHGs"
  ON public.shgs
  FOR SELECT
  USING (
    has_role(auth.uid(), 'ADMIN'::app_role) OR 
    has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
  );

-- Add geographic restrictions for staff - they can only see SHGs in their assigned zone/ward
CREATE POLICY "Staff can read SHGs in their assigned zone"
  ON public.shgs
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
        AND (
          (profiles.zone_assigned IS NOT NULL AND shgs.zone = profiles.zone_assigned)
          OR
          (profiles.ward_assigned IS NOT NULL AND shgs.ward = profiles.ward_assigned)
        )
    )
  );