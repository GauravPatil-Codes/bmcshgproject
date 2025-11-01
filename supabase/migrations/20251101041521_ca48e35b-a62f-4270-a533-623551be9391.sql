-- Update RLS policy for user_roles to allow staff to read all roles
DROP POLICY IF EXISTS "User roles readable by owner" ON public.user_roles;

CREATE POLICY "User roles readable by staff and owner"
ON public.user_roles
FOR SELECT
TO authenticated
USING (
  user_id = auth.uid() 
  OR has_role(auth.uid(), 'ADMIN'::app_role)
  OR has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
  OR has_role(auth.uid(), 'WARD_COORDINATOR'::app_role)
);