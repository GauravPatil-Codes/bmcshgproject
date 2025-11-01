-- Add MEMBER role to existing app_role enum
ALTER TYPE app_role ADD VALUE IF NOT EXISTS 'MEMBER';

-- Create function to auto-assign MEMBER role to new users
CREATE OR REPLACE FUNCTION public.handle_new_user_role()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Automatically assign MEMBER role to new users
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'MEMBER'::app_role);
  
  RETURN NEW;
END;
$$;

-- Create trigger to execute on user creation
DROP TRIGGER IF EXISTS on_auth_user_created_role ON auth.users;
CREATE TRIGGER on_auth_user_created_role
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user_role();

-- Update library_resources RLS policy to allow MEMBER role to read
DROP POLICY IF EXISTS "Library resources readable by everyone" ON public.library_resources;
CREATE POLICY "Library resources readable by authenticated users"
  ON public.library_resources
  FOR SELECT
  TO authenticated
  USING (is_active = true);

-- Update training_sessions RLS policy to allow MEMBER role to read
DROP POLICY IF EXISTS "Training readable by all authenticated" ON public.training_sessions;
CREATE POLICY "Training readable by all authenticated"
  ON public.training_sessions
  FOR SELECT
  TO authenticated
  USING (true);

COMMENT ON POLICY "Training readable by all authenticated" ON public.training_sessions IS 'All authenticated users including MEMBER role can view training schedules';