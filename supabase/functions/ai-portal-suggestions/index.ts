import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { verification_status, institution, inquiry_count, doc_count } = await req.json();
    const apiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!apiKey) throw new Error("Missing LOVABLE_API_KEY");

    const prompt = `You are an AI advisor for an institutional investment platform focused on Senegal and West Africa (ECOWAS). 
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
    
    // Parse the JSON array from the response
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
