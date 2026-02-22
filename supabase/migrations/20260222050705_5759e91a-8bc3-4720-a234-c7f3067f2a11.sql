
-- Add 'government' to app_role enum
ALTER TYPE public.app_role ADD VALUE IF NOT EXISTS 'government';

-- Proposal status enum
CREATE TYPE public.proposal_status AS ENUM ('draft', 'submitted', 'under_review', 'approved', 'rejected', 'archived');

-- Proposal type enum
CREATE TYPE public.proposal_type AS ENUM ('deal', 'tender', 'partnership', 'infrastructure');

-- Proposals table
CREATE TABLE public.proposals (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  title TEXT NOT NULL,
  proposal_type public.proposal_type NOT NULL DEFAULT 'deal',
  status public.proposal_status NOT NULL DEFAULT 'draft',
  sector TEXT NOT NULL,
  country TEXT NOT NULL DEFAULT 'Senegal',
  summary TEXT NOT NULL,
  capital_requirement TEXT,
  target_return TEXT,
  timeline TEXT,
  detailed_description TEXT,
  risk_assessment JSONB DEFAULT '{}',
  financial_projections JSONB DEFAULT '{}',
  ai_analysis JSONB DEFAULT '{}',
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Proposal documents
CREATE TABLE public.proposal_documents (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  proposal_id UUID NOT NULL REFERENCES public.proposals(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_type TEXT NOT NULL DEFAULT 'application/pdf',
  file_size BIGINT,
  uploaded_by UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.proposal_documents ENABLE ROW LEVEL SECURITY;

-- RLS for proposals
CREATE POLICY "Users can view own proposals" ON public.proposals
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all proposals" ON public.proposals
  FOR SELECT USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Verified users can insert proposals" ON public.proposals
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own draft proposals" ON public.proposals
  FOR UPDATE USING (auth.uid() = user_id AND status = 'draft');

CREATE POLICY "Admins can update any proposal" ON public.proposals
  FOR UPDATE USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Users can delete own draft proposals" ON public.proposals
  FOR DELETE USING (auth.uid() = user_id AND status = 'draft');

-- RLS for proposal documents
CREATE POLICY "Users can view own proposal docs" ON public.proposal_documents
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.proposals WHERE id = proposal_id AND user_id = auth.uid())
  );

CREATE POLICY "Admins can view all proposal docs" ON public.proposal_documents
  FOR SELECT USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Users can upload to own proposals" ON public.proposal_documents
  FOR INSERT WITH CHECK (
    auth.uid() = uploaded_by AND
    EXISTS (SELECT 1 FROM public.proposals WHERE id = proposal_id AND user_id = auth.uid())
  );

CREATE POLICY "Users can delete own proposal docs" ON public.proposal_documents
  FOR DELETE USING (
    EXISTS (SELECT 1 FROM public.proposals WHERE id = proposal_id AND user_id = auth.uid() AND status = 'draft')
  );

-- Trigger for updated_at
CREATE TRIGGER update_proposals_updated_at
  BEFORE UPDATE ON public.proposals
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Storage bucket for proposal documents
INSERT INTO storage.buckets (id, name, public) VALUES ('proposal-documents', 'proposal-documents', false)
ON CONFLICT (id) DO NOTHING;

-- Storage policies
CREATE POLICY "Users can upload proposal docs" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'proposal-documents' AND auth.uid() IS NOT NULL);

CREATE POLICY "Users can view proposal docs" ON storage.objects
  FOR SELECT USING (bucket_id = 'proposal-documents' AND auth.uid() IS NOT NULL);
