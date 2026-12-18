import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const allowedOrigin = "https://jenilop17.github.io";
const corsHeaders = {
  "Access-Control-Allow-Origin": allowedOrigin,
  "Access-Control-Allow-Headers": "content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Vary": "Origin",
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

async function sha256Hmac(secret: string, value: string) {
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
  return Array.from(new Uint8Array(signature), (b) => b.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");
  if (origin && origin !== allowedOrigin) return new Response("Origin not allowed", { status: 403 });
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  const turnstileSiteKey = Deno.env.get("TURNSTILE_SITE_KEY") ?? "";
  const turnstileSecret = Deno.env.get("TURNSTILE_SECRET_KEY") ?? "";
  const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";

  if (req.method === "GET") {
    return json({ available: Boolean(turnstileSiteKey && turnstileSecret && supabaseUrl && serviceRoleKey), siteKey: turnstileSiteKey || null });
  }
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  if (!turnstileSiteKey || !turnstileSecret || !supabaseUrl || !serviceRoleKey) {
    return json({ error: "Partner applications are not open yet." }, 503);
  }

  const contentLength = Number(req.headers.get("content-length") || "0");
  if (contentLength > 8192) return json({ error: "Request too large." }, 413);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  // Honeypot: silently accept bots without storing anything.
  if (typeof body.nickname === "string" && body.nickname.trim()) return json({ ok: true }, 201);

  const fields = ["businessName", "contactName", "email", "phone", "area", "website", "message", "turnstileToken"];
  if (fields.some((key) => typeof body[key] !== "string")) return json({ error: "Please complete the required fields." }, 400);

  const businessName = String(body.businessName).trim();
  const contactName = String(body.contactName).trim();
  const email = String(body.email).trim().toLowerCase();
  const phone = String(body.phone).trim();
  const area = String(body.area).trim();
  const website = String(body.website).trim();
  const message = String(body.message).trim();
  const token = String(body.turnstileToken).trim();

  if (businessName.length < 2 || businessName.length > 120 ||
      contactName.length < 2 || contactName.length > 100 ||
      email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      phone.length < 7 || phone.length > 30 ||
      area.length < 2 || area.length > 100 ||
      website.length > 200 || message.length > 1000 || !token || token.length > 2048) {
    return json({ error: "Please check the details and try again." }, 400);
  }

  const ip = (req.headers.get("cf-connecting-ip") || req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown").trim();
  const verification = new URLSearchParams({ secret: turnstileSecret, response: token });
  if (ip !== "unknown") verification.set("remoteip", ip);
  let turnstile: { success?: boolean; hostname?: string };
  try {
    const verifyResponse = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: verification,
    });
    turnstile = await verifyResponse.json();
  } catch {
    return json({ error: "Verification is temporarily unavailable. Please try again." }, 503);
  }
  if (!turnstile.success || turnstile.hostname !== "jenilop17.github.io") {
    return json({ error: "Please complete the security check and try again." }, 400);
  }

  const ipHash = await sha256Hmac(serviceRoleKey, ip);
  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/rpc/submit_tadaa_partner_application`, {
      method: "POST",
      headers: {
        "apikey": serviceRoleKey,
        "Authorization": `Bearer ${serviceRoleKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        p_business_name: businessName,
        p_contact_name: contactName,
        p_email: email,
        p_phone: phone,
        p_area: area,
        p_website: website,
        p_message: message,
        p_ip_hash: ipHash,
      }),
    });
    if (!response.ok) {
      const details = await response.text();
      if (response.status === 400 && details.includes("Application limit reached")) {
        return json({ error: "Too many applications from this connection. Please try again later." }, 429);
      }
      return json({ error: "We couldn't submit the application. Please try again later." }, 503);
    }
    const reference = await response.json();
    return json({ ok: true, reference }, 201);
  } catch {
    return json({ error: "We couldn't submit the application. Please try again later." }, 503);
  }
});
