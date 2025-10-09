-- Assign ADMIN role to user
INSERT INTO public.user_roles (user_id, role)
VALUES ('37e0bc6c-8d4b-4c2b-92a3-75c7995ba9af', 'ADMIN')
ON CONFLICT (user_id, role) DO NOTHING;