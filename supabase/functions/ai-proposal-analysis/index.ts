import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

function validateProposalInput(data: unknown): { valid: true; data: Record<string, string> } | { valid: false; error: string } {
  if (!data || typeof data !== 'object') return { valid: false, error: 'Invalid request body' };
  const d = data as Record<string, unknown>;
  
  const title = String(d.title ?? '').trim().slice(0, 200);
  const sector = String(d.sector ?? '').trim().slice(0, 100);
  const country = String(d.country ?? '').trim().slice(0, 100);
  const summary = String(d.summary ?? '').trim().slice(0, 2000);
  const detailed_description = String(d.detailed_description ?? '').trim().slice(0, 5000);
  const capital_requirement = String(d.capital_requirement ?? '').trim().slice(0, 100);
  const target_return = String(d.target_return ?? '').trim().slice(0, 100);
  const timeline = String(d.timeline ?? '').trim().slice(0, 200);
  const proposal_type = String(d.proposal_type ?? '').trim().slice(0, 50);

  if (!title) return { valid: false, error: 'Title is required' };
  if (!sector) return { valid: false, error: 'Sector is required' };
  if (!country) return { valid: false, error: 'Country is required' };
  if (!summary) return { valid: false, error: 'Summary is required' };

  const validTypes = ['deal', 'tender', 'partnership', 'infrastructure'];
  if (proposal_type && !validTypes.includes(proposal_type)) {
    return { valid: false, error: 'Invalid proposal type' };
  }

  return { valid: true, data: { title, sector, country, summary, detailed_description, capital_requirement, target_return, timeline, proposal_type } };
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_ANON_KEY") ?? "",
    { global: { headers: { Authorization: authHeader } } }
  );

  const token = authHeader.replace("Bearer ", "");
  const { data: claimsData, error: authError } = await supabase.auth.getClaims(token);
  if (authError || !claimsData?.claims) {
    return new Response(JSON.stringify({ error: "Invalid token" }), {
      status: 401,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const rawBody = await req.json();
    const validation = validateProposalInput(rawBody);
    if (!validation.valid) {
      return new Response(JSON.stringify({ error: validation.error }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const { title, sector, country, summary, detailed_description, capital_requirement, target_return, timeline, proposal_type } = validation.data;

    const apiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!apiKey) throw new Error("Missing LOVABLE_API_KEY");

    const prompt = `You are a senior investment analyst specializing in West African capital markets, particularly Senegal and ECOWAS.

Analyze this investment proposal:
- Title: ${title}
- Type: ${proposal_type}
- Sector: ${sector}
- Country: ${country}
- Summary: ${summary}
- Details: ${detailed_description || 'N/A'}
- Capital Requirement: ${capital_requirement || 'N/A'}
- Target Return: ${target_return || 'N/A'}
- Timeline: ${timeline || 'N/A'}

Provide a comprehensive analysis in JSON format with these exact keys:
{
  "suggestions": ["string array of 5 actionable suggestions to strengthen the proposal"],
  "risk_assessment": {
    "overall_level": "low" | "medium" | "high",
    "political_risk": "low" | "medium" | "high",
    "market_risk": "low" | "medium" | "high",
    "regulatory_risk": "low" | "medium" | "high",
    "execution_risk": "low" | "medium" | "high",
    "fx_risk": "low" | "medium" | "high",
    "summary": "2-3 sentence risk summary"
  },
  "financial_projections": {
    "estimated_irr": "percentage as string e.g. '14.5%'",
    "estimated_npv": "value as string e.g. '$2.3M'",
    "payback_period": "period as string e.g. '4.2 years'",
    "confidence": "low" | "medium" | "high",
    "assumptions": "key assumptions in 1-2 sentences"
  },
  "sector_context": "2-3 sentences on sector dynamics in the target country",
  "institutional_alignment": "Which DFIs, government bodies, or multilaterals align with this proposal",
  "comparable_deals": "Reference 2-3 comparable deals or precedents in West Africa"
}

Return ONLY valid JSON, no markdown or other text.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.4,
        max_tokens: 2000,
      }),
    });

    const result = await response.json();
    const content = result.choices?.[0]?.message?.content || "{}";

    let analysis;
    try {
      const cleaned = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      analysis = JSON.parse(cleaned);
    } catch {
      analysis = {
        suggestions: [
          "Add detailed financial projections with IRR and NPV calculations",
          "Include regulatory mapping for the target jurisdiction",
          "Identify potential DFI co-financing partners (AfDB, IFC, BOAD)",
          "Add risk mitigation strategies for currency and political risks",
          "Include comparable deal precedents from the ECOWAS region"
        ],
        risk_assessment: {
          overall_level: "medium", political_risk: "medium", market_risk: "medium",
          regulatory_risk: "medium", execution_risk: "medium", fx_risk: "medium",
          summary: "Standard risk profile for West African investment. Political stability in Senegal is relatively strong. Currency risk mitigated by CFA Franc peg."
        },
        financial_projections: {
          estimated_irr: "12-18%", estimated_npv: "Requires detailed cash flow analysis",
          payback_period: "5-7 years", confidence: "low",
          assumptions: "Based on sector averages for West African investments. Detailed financial modeling required."
        },
        sector_context: "Analysis requires more detailed sector data.",
        institutional_alignment: "AfDB, IFC, BOAD, and APIX are potential institutional partners.",
        comparable_deals: "Further research needed for comparable deals."
      };
    }

    return new Response(JSON.stringify({ analysis }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Analysis failed" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
