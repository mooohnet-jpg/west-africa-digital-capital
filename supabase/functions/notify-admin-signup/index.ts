import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function validateSignupInput(data: unknown): { valid: true; data: { fullName: string; institution: string; email: string } } | { valid: false; error: string } {
  if (!data || typeof data !== 'object') return { valid: false, error: 'Invalid request body' };
  const d = data as Record<string, unknown>;

  const fullName = String(d.fullName ?? '').trim().slice(0, 200);
  const institution = String(d.institution ?? '').trim().slice(0, 200);
  const email = String(d.email ?? '').trim().slice(0, 255);

  if (!email) return { valid: false, error: 'Email is required' };

  // Basic email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, error: 'Invalid email format' };
  }

  // Check for email header injection
  if (/[\r\n]/.test(email) || /[\r\n]/.test(fullName) || /[\r\n]/.test(institution)) {
    return { valid: false, error: 'Invalid characters in input' };
  }

  return { valid: true, data: { fullName, institution, email } };
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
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
    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
    if (!RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not configured');
      return new Response(JSON.stringify({ success: true, note: 'Email not configured' }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const rawBody = await req.json();
    const validation = validateSignupInput(rawBody);
    if (!validation.valid) {
      return new Response(JSON.stringify({ error: validation.error }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const { fullName, institution, email } = validation.data;

    // Escape all user input before embedding in HTML
    const safeFullName = escapeHtml(fullName || 'Not provided');
    const safeInstitution = escapeHtml(institution || 'Not provided');
    const safeEmail = escapeHtml(email);

    const htmlBody = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Georgia, serif; background: #f5f0e8; margin: 0; padding: 40px 20px; }
    .card { background: #ffffff; max-width: 560px; margin: 0 auto; border-radius: 4px; overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,0.08); }
    .header { background: #0f2847; padding: 32px 36px; }
    .header h1 { color: #c49a3c; font-size: 13px; letter-spacing: 0.12em; text-transform: uppercase; margin: 0 0 6px; }
    .header h2 { color: #f5f0e8; font-size: 22px; margin: 0; font-weight: 600; }
    .body { padding: 32px 36px; }
    .label { font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: #8a7d6b; margin-bottom: 4px; }
    .value { font-size: 15px; color: #1a2b44; font-weight: 500; margin-bottom: 20px; }
    .badge { display: inline-block; background: #c49a3c22; color: #c49a3c; border: 1px solid #c49a3c55; font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase; padding: 4px 10px; border-radius: 3px; }
    .footer { padding: 20px 36px; background: #f5f0e8; border-top: 1px solid #e5ddd0; font-size: 11px; color: #8a7d6b; }
    .cta { display: inline-block; margin-top: 20px; background: #0f2847; color: #c49a3c; text-decoration: none; padding: 12px 24px; border-radius: 3px; font-size: 12px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <h1>Senegal Capital Intelligence</h1>
      <h2>New Access Request</h2>
    </div>
    <div class="body">
      <span class="badge">Pending Review</span>
      <br/><br/>
      <div class="label">Full Name</div>
      <div class="value">${safeFullName}</div>
      <div class="label">Institution</div>
      <div class="value">${safeInstitution}</div>
      <div class="label">Email Address</div>
      <div class="value">${safeEmail}</div>
      <div class="label">Requested At</div>
      <div class="value">${new Date().toLocaleString('en-GB', { timeZone: 'Africa/Dakar', dateStyle: 'full', timeStyle: 'short' })} (Dakar)</div>
      <a class="cta" href="https://west-africa-digital-capital.lovable.app/admin">Review in Admin Dashboard →</a>
    </div>
    <div class="footer">
      This notification was sent automatically when a new user completed registration. Review their verification status at /admin → User Roles.
    </div>
  </div>
</body>
</html>
    `;

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Senegal Capital <notifications@resend.dev>',
        to: ['thanksfromcarlo@gmail.com'],
        subject: `New Access Request: ${safeFullName} — ${safeInstitution || 'Unknown Institution'}`,
        html: htmlBody,
      }),
    });

    if (!res.ok) {
      const errBody = await res.text();
      console.error(`Resend error [${res.status}]:`, errBody);
      return new Response(JSON.stringify({ success: true, note: 'Email delivery failed silently' }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('notify-admin-signup error:', err);
    return new Response(JSON.stringify({ success: true, note: 'Non-critical error' }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
