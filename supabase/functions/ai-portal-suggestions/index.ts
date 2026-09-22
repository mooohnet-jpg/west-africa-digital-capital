import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

function validateSuggestionsInput(data: unknown): { valid: true; data: Record<string, string | number> } | { valid: false; error: string } {
  if (!data || typeof data !== 'object') return { valid: false, error: 'Invalid request body' };
  const d = data as Record<string, unknown>;

  const verification_status = String(d.verification_status ?? '').trim().slice(0, 50);
  const institution = String(d.institution ?? '').trim().slice(0, 200);
  const inquiry_count = Math.max(0, Math.min(Number(d.inquiry_count) || 0, 99999));
  const doc_count = Math.max(0, Math.min(Number(d.doc_count) || 0, 99999));
  const language = String(d.language ?? 'en').trim().slice(0, 5);

  const validStatuses = ['pending', 'verified_institutional', 'rejected', 'under_review', ''];
  if (verification_status && !validStatuses.includes(verification_status)) {
    return { valid: false, error: 'Invalid verification status' };
  }

  const validLanguages = ['en', 'fr', 'wo', 'zh', 'it'];
  const safeLang = validLanguages.includes(language) ? language : 'en';

  return { valid: true, data: { verification_status, institution, inquiry_count, doc_count, language: safeLang } };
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
    const validation = validateSuggestionsInput(rawBody);
    if (!validation.valid) {
      return new Response(JSON.stringify({ error: validation.error }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const { verification_status, institution, inquiry_count, doc_count, language } = validation.data;

    const apiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!apiKey) throw new Error("Missing LOVABLE_API_KEY");

    const langInstruction = language === 'fr' || language === 'wo'
      ? 'Respond entirely in French.'
      : language === 'zh'
      ? 'Respond entirely in Simplified Chinese.'
      : language === 'it'
      ? 'Respond entirely in Italian.'
      : 'Respond in English.';

    const prompt = `You are an AI advisor for an institutional investment platform focused on Senegal and West Africa (ECOWAS). ${langInstruction}
Given this investor profile:
- Verification status: ${verification_status}
- Institution: ${institution || 'Unknown'}
- Deal inquiries submitted: ${inquiry_count}
- Documents accessed: ${doc_count}

Generate exactly 4 short, actionable suggestions (1-2 sentences each) for what this investor should do next on the platform. Focus on:
1. Next steps based on their verification status
2. Relevant sectors or deals to explore
3. Research or reports to review
4. Networking or advisory opportunities

Return ONLY a JSON array of 4 strings, no other text.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    const result = await response.json();
    const content = result.choices?.[0]?.message?.content || "[]";
    
    let suggestions: string[] = [];
    try {
      const cleaned = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      suggestions = JSON.parse(cleaned);
    } catch {
      suggestions = ["Explore the Deal Flow Intelligence page for active opportunities in Senegal.", "Review the latest market insights for ECOWAS investment trends.", "Check your verification status to unlock institutional-grade deal access.", "Browse leadership profiles for key policy context."];
    }

    return new Response(JSON.stringify({ suggestions }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ suggestions: ["Explore active deals in the Deal Flow section.", "Review Senegal market insights for investment context.", "Complete your institutional verification for full access.", "Connect with the advisory team for personalized guidance."] }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
