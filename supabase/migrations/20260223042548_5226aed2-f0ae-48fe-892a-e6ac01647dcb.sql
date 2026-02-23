
-- Create notifications table for real-time updates
CREATE TABLE public.notifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  type TEXT NOT NULL DEFAULT 'info',
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  read BOOLEAN NOT NULL DEFAULT false,
  related_id UUID,
  related_type TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own notifications"
ON public.notifications FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications"
ON public.notifications FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Admins can insert notifications"
ON public.notifications FOR INSERT
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "System can insert notifications"
ON public.notifications FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Enable realtime for notifications
ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;

-- Create function to auto-notify on proposal status change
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
      'Your proposal "' || NEW.title || '" has been ' || REPLACE(NEW.status::text, '_', ' ') || '.',
      NEW.id,
      'proposal'
    );
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_proposal_status_change
AFTER UPDATE ON public.proposals
FOR EACH ROW
EXECUTE FUNCTION public.notify_proposal_status_change();

-- Create function to auto-notify on verification status change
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
           ELSE 'Your verification status has been updated to ' || NEW.verification_status || '.' END,
      'verification'
    );
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_verification_change
AFTER UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.notify_verification_change();
