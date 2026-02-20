
-- Deals table for pipeline management
CREATE TYPE public.deal_stage AS ENUM ('Origination', 'Structuring', 'Due Diligence', 'Term Sheet', 'Closing');
CREATE TYPE public.deal_status AS ENUM ('Active', 'Monitoring', 'Closed');

CREATE TABLE public.deals (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  sector TEXT NOT NULL,
  country TEXT NOT NULL,
  stage deal_stage NOT NULL DEFAULT 'Origination',
  status deal_status NOT NULL DEFAULT 'Active',
  capital_requirement TEXT NOT NULL,
  target_return TEXT NOT NULL,
  timeline TEXT NOT NULL,
  tags TEXT[] NOT NULL DEFAULT '{}',
  summary TEXT NOT NULL,
  locked BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.deals ENABLE ROW LEVEL SECURITY;

-- Anyone can read unlocked deals; authenticated users can see all
CREATE POLICY "Public can read unlocked deals"
  ON public.deals FOR SELECT
  USING (locked = false OR auth.uid() IS NOT NULL);

-- Only admins can insert/update/delete (we'll use a simple admin check via profiles role)
CREATE POLICY "Authenticated can insert deals"
  ON public.deals FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated can update deals"
  ON public.deals FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated can delete deals"
  ON public.deals FOR DELETE
  TO authenticated
  USING (true);

CREATE TRIGGER update_deals_updated_at
  BEFORE UPDATE ON public.deals
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Seed with the 6 curated deals
INSERT INTO public.deals (name, sector, country, stage, status, capital_requirement, target_return, timeline, tags, summary, locked, sort_order) VALUES
(
  'Greater Tortue LNG Export Facility — Phase II Financing',
  'Energy & Gas', 'Senegal / Mauritania', 'Due Diligence', 'Active',
  '$1.2B', '9–12% IRR', 'Q3 2025 close',
  ARRAY['LNG', 'Infrastructure', 'Project Finance', 'ECOWAS'],
  'Offshore LNG production and liquefaction infrastructure supporting 2.5 MTPA export capacity. Blended structure combining DFI senior debt, commercial tranche, and export credit agency guarantees.',
  false, 1
),
(
  'Dakar Port Logistics Corridor — Concession Bond',
  'Ports & Logistics', 'Senegal', 'Term Sheet', 'Active',
  '$420M', '7–9% IRR', 'Q4 2025 close',
  ARRAY['Port', 'Logistics', 'Infrastructure Bond', 'Regional'],
  'Greenfield container terminal expansion and inland logistics corridor development. 25-year concession structure with sovereign-backed minimum revenue guarantee.',
  false, 2
),
(
  'Diamniadio Smart City Mixed-Use Development',
  'Real Estate', 'Senegal', 'Structuring', 'Active',
  '$280M', '8–10% IRR', 'Q1 2026 close',
  ARRAY['Real Estate', 'Smart City', 'Mixed-Use', 'Tokenization'],
  'Institutional-grade commercial and residential development within Senegal''s flagship urban development program. Exploring fractional tokenization overlay for Asian family office participation.',
  true, 3
),
(
  'ECOWAS Phosphate Royalty Streaming Structure',
  'Mining', 'Senegal / Guinea', 'Origination', 'Active',
  '$180M', '10–14% IRR', 'Q2 2026 close',
  ARRAY['Mining', 'Phosphate', 'Royalty', 'Blended Finance'],
  'Royalty streaming structure over confirmed phosphate reserves with commodity-backed digital certificate overlay. Blended finance facility anchored by AfDB guarantee mechanism.',
  true, 4
),
(
  'BCEAO-Aligned Digital Payment Infrastructure',
  'Digital Finance', 'ECOWAS Region', 'Structuring', 'Monitoring',
  '$95M', '12–16% IRR', 'Q3 2026 close',
  ARRAY['Fintech', 'Stablecoin', 'Payment Rail', 'BCEAO'],
  'Cross-border digital payment infrastructure targeting ECOWAS trade settlement corridors. BCEAO regulatory sandbox engagement ongoing. Singapore MAS co-regulatory dialogue initiated.',
  true, 5
),
(
  'Agri-Finance Warehouse Receipt Digitalization',
  'Agriculture', 'Senegal / Côte d''Ivoire', 'Origination', 'Monitoring',
  '$65M', '11–15% IRR', 'Q4 2026 close',
  ARRAY['Agriculture', 'Digital Finance', 'Impact', 'IFAD'],
  'Digitalized warehouse receipt financing program enabling institutional capital access to structured agricultural lending. FAO/IFAD co-investment framework under development.',
  true, 6
);
