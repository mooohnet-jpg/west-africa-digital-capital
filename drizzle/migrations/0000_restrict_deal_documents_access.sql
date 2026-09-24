CREATE OR REPLACE FUNCTION public.is_verified_institutional(_user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.profiles WHERE user_id = _user_id AND verification_status = 'verified_institutional')
$$;

DROP POLICY IF EXISTS "Authenticated users can view deal documents" ON public.deal_documents;
CREATE POLICY "Verified or admin can view deal documents" ON public.deal_documents
FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.is_verified_institutional(auth.uid()));

DROP POLICY IF EXISTS "Authenticated can read deal documents" ON storage.objects;
CREATE POLICY "Verified or admin can read deal documents" ON storage.objects
FOR SELECT TO authenticated
USING (bucket_id = 'deal-documents' AND (public.has_role(auth.uid(), 'admin') OR public.is_verified_institutional(auth.uid())));