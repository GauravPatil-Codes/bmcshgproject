-- Drop existing restrictive policy for user_roles management
DROP POLICY IF EXISTS "User roles manageable by admins" ON public.user_roles;

-- Create hierarchical role assignment policies
-- Admins can assign ANY role
CREATE POLICY "Admins can manage all user roles"
ON public.user_roles
FOR ALL
TO authenticated
USING (has_role(auth.uid(), 'ADMIN'::app_role))
WITH CHECK (has_role(auth.uid(), 'ADMIN'::app_role));

-- Project Managers can assign CRP and WARD_COORDINATOR roles (not ADMIN or PROJECT_MANAGER)
CREATE POLICY "Managers can assign CRP and Ward Coordinator roles"
ON public.user_roles
FOR ALL
TO authenticated
USING (
  has_role(auth.uid(), 'PROJECT_MANAGER'::app_role) AND 
  role IN ('CRP'::app_role, 'WARD_COORDINATOR'::app_role)
)
WITH CHECK (
  has_role(auth.uid(), 'PROJECT_MANAGER'::app_role) AND 
  role IN ('CRP'::app_role, 'WARD_COORDINATOR'::app_role)
);

-- Ward Coordinators can assign CRP role only
CREATE POLICY "Ward Coordinators can assign CRP role"
ON public.user_roles
FOR ALL
TO authenticated
USING (
  has_role(auth.uid(), 'WARD_COORDINATOR'::app_role) AND 
  role = 'CRP'::app_role
)
WITH CHECK (
  has_role(auth.uid(), 'WARD_COORDINATOR'::app_role) AND 
  role = 'CRP'::app_role
);