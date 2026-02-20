-- 1. Add verification_status to profiles
ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS verification_status text NOT NULL DEFAULT 'pending';

ALTER TABLE public.profiles
ADD CONSTRAINT profiles_verification_status_check
CHECK (verification_status IN ('pending', 'verified_institutional', 'rejected'));

-- 2. Add institutional_only flag to deals
ALTER TABLE public.deals
ADD COLUMN IF NOT EXISTS institutional_only boolean NOT NULL DEFAULT false;

-- 3. Deal documents table
CREATE TABLE IF NOT EXISTS public.deal_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  deal_id uuid NOT NULL REFERENCES public.deals(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  file_path text NOT NULL,
  file_type text NOT NULL DEFAULT 'application/pdf',
  file_size bigint,
  uploaded_by uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.deal_documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view deal documents"
  ON public.deal_documents FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Admins can insert deal documents"
  ON public.deal_documents FOR INSERT
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete deal documents"
  ON public.deal_documents FOR DELETE
  USING (public.has_role(auth.uid(), 'admin'));

-- 4. Deal inquiries table (interest expressions)
CREATE TABLE IF NOT EXISTS public.deal_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  deal_id uuid NOT NULL REFERENCES public.deals(id) ON DELETE CASCADE,
  user_id uuid NOT NULL,
  full_name text NOT NULL,
  institution text NOT NULL,
  message text NOT NULL,
  commitment_range text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.deal_inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert own inquiries"
  ON public.deal_inquiries FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own inquiries"
  ON public.deal_inquiries FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all inquiries"
  ON public.deal_inquiries FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

-- 5. Storage bucket for deal documents (private)
INSERT INTO storage.buckets (id, name, public)
VALUES ('deal-documents', 'deal-documents', false)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Authenticated can read deal documents"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'deal-documents' AND auth.uid() IS NOT NULL);

CREATE POLICY "Admins can upload deal documents"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'deal-documents' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete deal documents"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'deal-documents' AND public.has_role(auth.uid(), 'admin'));

-- 6. Allow admins to update user verification status
CREATE POLICY "Admins can update profiles"
  ON public.profiles FOR UPDATE
  USING (public.has_role(auth.uid(), 'admin'));
