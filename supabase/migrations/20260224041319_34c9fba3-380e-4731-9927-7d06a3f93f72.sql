-- Fix 1: Restrict deals write operations to admin-only
DROP POLICY IF EXISTS "Authenticated can insert deals" ON public.deals;
DROP POLICY IF EXISTS "Authenticated can update deals" ON public.deals;
DROP POLICY IF EXISTS "Authenticated can delete deals" ON public.deals;

CREATE POLICY "Admins can insert deals"
  ON public.deals FOR INSERT
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update deals"
  ON public.deals FOR UPDATE
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete deals"
  ON public.deals FOR DELETE
  USING (public.has_role(auth.uid(), 'admin'));

-- Fix 2: SQL injection prevention in notification triggers using format()
CREATE OR REPLACE FUNCTION public.notify_proposal_status_change()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF OLD.status IS DISTINCT FROM NEW.status THEN
    INSERT INTO public.notifications (user_id, type, title, message, related_id, related_type)
    VALUES (
      NEW.user_id,
      CASE WHEN NEW.status = 'approved' THEN 'success'
           WHEN NEW.status = 'rejected' THEN 'error'
           ELSE 'info' END,
      'Proposal Status Updated',
      format('Your proposal "%s" has been %s.', NEW.title, REPLACE(NEW.status::text, '_', ' ')),
      NEW.id,
      'proposal'
    );
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.notify_verification_change()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF OLD.verification_status IS DISTINCT FROM NEW.verification_status THEN
    INSERT INTO public.notifications (user_id, type, title, message, related_type)
    VALUES (
      NEW.user_id,
      CASE WHEN NEW.verification_status = 'verified_institutional' THEN 'success'
           WHEN NEW.verification_status = 'rejected' THEN 'error'
           ELSE 'info' END,
      'Verification Status Updated',
      CASE WHEN NEW.verification_status = 'verified_institutional' THEN 'Your institutional verification has been approved. You now have full access to premium content.'
           WHEN NEW.verification_status = 'rejected' THEN 'Your institutional verification was not approved. Please contact us for more information.'
           ELSE format('Your verification status has been updated to %s.', NEW.verification_status) END,
      'verification'
    );
  END IF;
  RETURN NEW;
END;
$$;

-- Fix 3: Restrict proposal-documents storage to owner/admin only
DROP POLICY IF EXISTS "Users can view proposal docs" ON storage.objects;
DROP POLICY IF EXISTS "Users can upload proposal docs" ON storage.objects;

CREATE POLICY "Users can view own proposal docs in storage" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'proposal-documents' AND (
      (storage.foldername(name))[1] = auth.uid()::text OR
      public.has_role(auth.uid(), 'admin')
    )
  );

CREATE POLICY "Users can upload to own folder in storage" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'proposal-documents' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );
