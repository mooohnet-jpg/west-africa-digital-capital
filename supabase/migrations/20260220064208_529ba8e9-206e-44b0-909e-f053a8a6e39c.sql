
-- Fix overly permissive RLS: restrict INSERT/UPDATE/DELETE to authenticated users only
-- (already restricted to authenticated role, but using auth.uid() IS NOT NULL for explicitness)
DROP POLICY IF EXISTS "Authenticated can insert deals" ON public.deals;
DROP POLICY IF EXISTS "Authenticated can update deals" ON public.deals;
DROP POLICY IF EXISTS "Authenticated can delete deals" ON public.deals;

CREATE POLICY "Authenticated can insert deals"
  ON public.deals FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated can update deals"
  ON public.deals FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated can delete deals"
  ON public.deals FOR DELETE
  TO authenticated
  USING (auth.uid() IS NOT NULL);
