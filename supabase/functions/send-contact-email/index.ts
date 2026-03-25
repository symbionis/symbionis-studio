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
        MessageStream: "outbound",
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error("Postmark error (notification):", err);
      return new Response(
        JSON.stringify({ error: "Failed to send email" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Send confirmation email to the submitter
    const confirmResponse = await fetch("https://api.postmarkapp.com/email", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Postmark-Server-Token": POSTMARK_API_KEY,
      },
      body: JSON.stringify({
        From: CONTACT_EMAIL,
        To: email,
        Subject: "Symbionis Studio — Merci pour votre message",
        HtmlBody: `
          <div style="font-family: 'DM Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; color: #4A5568; background-color: #ffffff;">
            <div style="text-align: center; margin-bottom: 32px;">
              <h1 style="font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 300; font-size: 28px; color: #4A5568; letter-spacing: 0.15em; margin: 0;">
                SYMBIONIS STUDIO
              </h1>
              <div style="width: 60px; height: 1px; background-color: #C4A55A; margin: 16px auto;"></div>
            </div>

            <p style="font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-size: 18px; color: #7C9AAF; text-align: center; margin: 0 0 32px;">
              Merci pour votre message, ${nom}.
            </p>

            <p style="font-size: 15px; line-height: 1.7; color: #4A5568; margin: 0 0 20px;">
              Nous avons bien reçu votre message et nous vous en remercions. Chaque projet commence par une conversation, et nous sommes heureux que vous ayez fait le premier pas.
            </p>

            <p style="font-size: 15px; line-height: 1.7; color: #4A5568; margin: 0 0 20px;">
              Notre équipe prendra connaissance de votre demande et vous répondra dans les meilleurs délais.
            </p>

            <p style="font-size: 15px; line-height: 1.7; color: #4A5568; margin: 0 0 32px;">
              À très bientôt,<br/>
              <span style="font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; color: #7C9AAF;">L'équipe Symbionis Studio</span>
            </p>

            <hr style="border: none; border-top: 1px solid #C4A55A40; margin: 32px 0 16px;" />
            <p style="font-size: 12px; color: #A0AEC0; text-align: center;">
              Symbionis Studio · Vésenaz, Genève<br/>
              L'art du décor mural
            </p>
          </div>
        `,
        TextBody: `Merci pour votre message, ${nom}.\n\nNous avons bien reçu votre message et nous vous en remercions. Notre équipe prendra connaissance de votre demande et vous répondra dans les meilleurs délais.\n\nÀ très bientôt,\nL'équipe Symbionis Studio\n\nSymbionis Studio · Vésenaz, Genève`,
        MessageStream: "outbound",
      }),
    });

    if (!confirmResponse.ok) {
      const err = await confirmResponse.text();
      console.error("Postmark error (confirmation):", err);
      // Don't fail the whole request — the notification was already sent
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
