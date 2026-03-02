import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const VALID_COUNTRIES = [
  "senegal", "côte d'ivoire", "cote d'ivoire", "ghana", "nigeria", "mali",
  "burkina faso", "guinea", "niger", "togo", "benin", "sierra leone",
  "liberia", "gambia", "guinea-bissau", "cape verde",
];

function getCountryCode(country: string): string {
  const map: Record<string, string> = {
    "senegal": "SN", "côte d'ivoire": "CI", "cote d'ivoire": "CI",
    "ghana": "GH", "nigeria": "NG", "mali": "ML",
    "burkina faso": "BF", "guinea": "GN", "niger": "NE",
    "togo": "TG", "benin": "BJ", "sierra leone": "SL",
    "liberia": "LR", "gambia": "GM", "guinea-bissau": "GW",
    "cape verde": "CV",
  };
  return map[country.toLowerCase()] || "SN";
}

function validateEnrichInput(data: unknown): { valid: true; data: { country: string; sector: string } } | { valid: false; error: string } {
  if (!data || typeof data !== 'object') return { valid: false, error: 'Invalid request body' };
  const d = data as Record<string, unknown>;

  const country = String(d.country ?? '').trim().slice(0, 100);
  const sector = String(d.sector ?? '').trim().slice(0, 100);

  if (!country) return { valid: false, error: 'Country is required' };
  if (!sector) return { valid: false, error: 'Sector is required' };

  const normalizedCountry = country.toLowerCase();
  if (!VALID_COUNTRIES.includes(normalizedCountry)) {
    return { valid: false, error: 'Unsupported country' };
  }

  return { valid: true, data: { country, sector } };
}

async function fetchWorldBankData(country: string) {
  const countryCode = getCountryCode(country);
  const indicators = [
    { id: "NY.GDP.MKTP.CD", label: "GDP (current US$)" },
    { id: "NY.GDP.MKTP.KD.ZG", label: "GDP Growth (%)" },
    { id: "FP.CPI.TOTL.ZG", label: "Inflation (%)" },
    { id: "BX.KLT.DINV.CD.WD", label: "FDI Net Inflows (US$)" },
    { id: "GC.DOD.TOTL.GD.ZS", label: "Govt Debt (% of GDP)" },
  ];

  const results: Record<string, any> = {};
  
  await Promise.all(indicators.map(async (ind) => {
    try {
      const res = await fetch(
        `https://api.worldbank.org/v2/country/${countryCode}/indicator/${ind.id}?format=json&date=2020:2024&per_page=5`,
        { signal: AbortSignal.timeout(5000) }
      );
      if (res.ok) {
        const data = await res.json();
        if (data[1] && data[1].length > 0) {
          const latest = data[1].find((d: any) => d.value !== null);
          if (latest) {
            results[ind.label] = {
              value: ind.id.includes("CD") || ind.id.includes("WD")
                ? `$${(latest.value / 1e9).toFixed(1)}B`
                : `${latest.value.toFixed(1)}%`,
              year: latest.date,
            };
          }
        }
      }
    } catch { /* timeout or error, skip */ }
  }));

  return results;
}

async function fetchIMFData(country: string) {
  const isoCode = getCountryCode(country).toUpperCase();
  try {
    const res = await fetch(
      `https://www.imf.org/external/datamapper/api/v1/NGDP_RPCH/${isoCode}?periods=2024,2025,2026`,
      { signal: AbortSignal.timeout(5000) }
    );
    if (res.ok) {
      const data = await res.json();
      const values = data?.values?.NGDP_RPCH?.[isoCode];
      if (values) {
        return {
          "GDP Growth Forecast": Object.entries(values).map(([year, val]) => ({
            year,
            value: `${(val as number).toFixed(1)}%`,
          })),
          source: "IMF World Economic Outlook",
        };
      }
    }
  } catch { /* timeout */ }
  return null;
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
    const validation = validateEnrichInput(rawBody);
    if (!validation.valid) {
      return new Response(JSON.stringify({ error: validation.error }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const { country, sector } = validation.data;

    const [worldBankData, imfData] = await Promise.all([
      fetchWorldBankData(country),
      fetchIMFData(country),
    ]);

    const apiKey = Deno.env.get("LOVABLE_API_KEY");
    let sectorIntelligence = null;

    if (apiKey) {
      try {
        const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "google/gemini-2.5-flash-lite",
            messages: [{
              role: "user",
              content: `Given World Bank data for ${country}: ${JSON.stringify(worldBankData)}, and IMF projections: ${JSON.stringify(imfData)}, provide a brief (3-4 sentences) sector-specific intelligence note for the "${sector}" sector. Include relevant APIX investment climate data points if applicable. Return plain text only, no JSON.`
            }],
            temperature: 0.3,
            max_tokens: 300,
          }),
        });
        const result = await res.json();
        sectorIntelligence = result.choices?.[0]?.message?.content || null;
      } catch { /* AI enrichment is optional */ }
    }

    return new Response(JSON.stringify({
      world_bank: worldBankData,
      imf: imfData,
      sector_intelligence: sectorIntelligence,
      country,
      sector,
      timestamp: new Date().toISOString(),
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Enrichment failed" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
