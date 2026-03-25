import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { nom, email, message } = await req.json();

    if (!nom || !email || !message) {
      return new Response(
        JSON.stringify({ error: "All fields are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const POSTMARK_API_KEY = Deno.env.get("POSTMARK_API_KEY");
    const CONTACT_EMAIL = Deno.env.get("CONTACT_EMAIL");

    if (!POSTMARK_API_KEY || !CONTACT_EMAIL) {
      console.error("Missing POSTMARK_API_KEY or CONTACT_EMAIL");
      return new Response(
        JSON.stringify({ error: "Server configuration error" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const response = await fetch("https://api.postmarkapp.com/email", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Postmark-Server-Token": POSTMARK_API_KEY,
      },
      body: JSON.stringify({
        From: CONTACT_EMAIL,
        To: CONTACT_EMAIL,
        ReplyTo: email,
        Subject: `Symbionis Studio — Nouveau message de ${nom}`,
        HtmlBody: `
          <div style="font-family: 'DM Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; color: #4A5568;">
            <h1 style="font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 300; font-size: 24px; color: #4A5568; border-bottom: 1px solid #C4A55A40; padding-bottom: 16px;">
              Nouveau message — Symbionis Studio
            </h1>
            <p style="margin: 24px 0 8px; font-weight: 600;">Nom</p>
            <p style="margin: 0; color: #4A5568;">${nom}</p>
            <p style="margin: 24px 0 8px; font-weight: 600;">Email</p>
            <p style="margin: 0;"><a href="mailto:${email}" style="color: #7C9AAF;">${email}</a></p>
            <p style="margin: 24px 0 8px; font-weight: 600;">Message</p>
            <p style="margin: 0; white-space: pre-wrap; color: #4A5568;">${message}</p>
            <hr style="border: none; border-top: 1px solid #D4C5A9; margin: 40px 0 16px;" />
            <p style="font-size: 12px; color: #A0AEC0;">Ce message a été envoyé depuis le formulaire de contact de symbionis-studio.lovable.app</p>
          </div>
        `,
        TextBody: `Nouveau message de ${nom} (${email}):\n\n${message}`,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error("Postmark error:", err);
      return new Response(
        JSON.stringify({ error: "Failed to send email" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
