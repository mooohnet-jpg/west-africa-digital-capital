-- Allow admins to view all profiles (needed for user management tab)
CREATE POLICY "Admins can view all profiles"
  ON public.profiles
  FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

-- Allow admins to view all user_roles (needed to show who is admin)
CREATE POLICY "Admins can view all user_roles"
  ON public.user_roles
  FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

-- Allow admins to insert user_roles (to promote users)
CREATE POLICY "Admins can insert user_roles"
  ON public.user_roles
  FOR INSERT
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Allow admins to delete user_roles (to revoke admin)
CREATE POLICY "Admins can delete user_roles"
  ON public.user_roles
  FOR DELETE
  USING (public.has_role(auth.uid(), 'admin'));
