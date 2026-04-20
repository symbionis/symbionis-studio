interface Env {
  POSTMARK_SERVER_TOKEN: string;
  CONTACT_EMAIL: string;
}

interface ContactPayload {
  nom?: unknown;
  email?: unknown;
  message?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!),
  );

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname !== '/api/contact') {
      return json(404, { error: 'Not found' });
    }
    if (request.method !== 'POST') {
      return json(405, { error: 'Method not allowed' });
    }

    let payload: ContactPayload;
    try {
      payload = await request.json();
    } catch {
      return json(400, { error: 'Invalid JSON' });
    }

    const nom = typeof payload.nom === 'string' ? payload.nom.trim() : '';
    const email = typeof payload.email === 'string' ? payload.email.trim() : '';
    const message = typeof payload.message === 'string' ? payload.message.trim() : '';

    if (!nom || !email || !message) {
      return json(400, { error: 'All fields are required' });
    }
    if (!EMAIL_RE.test(email)) {
      return json(400, { error: 'Invalid email' });
    }
    if (nom.length > 200 || email.length > 200 || message.length > 5000) {
      return json(400, { error: 'Field too long' });
    }

    if (!env.POSTMARK_SERVER_TOKEN || !env.CONTACT_EMAIL) {
      console.error('POSTMARK_SERVER_TOKEN or CONTACT_EMAIL is not configured');
      return json(500, { error: 'Server misconfigured' });
    }

    const postmarkHeaders = {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Postmark-Server-Token': env.POSTMARK_SERVER_TOKEN,
    };

    const safeNom = escapeHtml(nom);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);

    try {
      const notify = await fetch('https://api.postmarkapp.com/email', {
        method: 'POST',
        headers: postmarkHeaders,
        body: JSON.stringify({
          From: env.CONTACT_EMAIL,
          To: env.CONTACT_EMAIL,
          ReplyTo: email,
          Subject: `Symbionis Studio — Nouveau message de ${nom}`,
          HtmlBody: `
            <div style="font-family: 'DM Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; color: #4A5568;">
              <h1 style="font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 300; font-size: 24px; color: #4A5568; border-bottom: 1px solid #C4A55A40; padding-bottom: 16px;">
                Nouveau message — Symbionis Studio
              </h1>
              <p style="margin: 24px 0 8px; font-weight: 600;">Nom</p>
              <p style="margin: 0; color: #4A5568;">${safeNom}</p>
              <p style="margin: 24px 0 8px; font-weight: 600;">Email</p>
              <p style="margin: 0;"><a href="mailto:${safeEmail}" style="color: #7C9AAF;">${safeEmail}</a></p>
              <p style="margin: 24px 0 8px; font-weight: 600;">Message</p>
              <p style="margin: 0; white-space: pre-wrap; color: #4A5568;">${safeMessage}</p>
              <hr style="border: none; border-top: 1px solid #D4C5A9; margin: 40px 0 16px;" />
              <p style="font-size: 12px; color: #A0AEC0;">Ce message a été envoyé depuis le formulaire de contact de symbionis-studio.</p>
            </div>
          `,
          TextBody: `Nouveau message de ${nom} (${email}):\n\n${message}`,
          MessageStream: 'outbound',
        }),
      });

      if (!notify.ok) {
        const errorText = await notify.text();
        console.error(`Postmark notify failed [${notify.status}]: ${errorText}`);
        return json(502, { error: 'Failed to send message' });
      }

      const notifyData = (await notify.json()) as { MessageID?: string };

      const confirm = await fetch('https://api.postmarkapp.com/email', {
        method: 'POST',
        headers: postmarkHeaders,
        body: JSON.stringify({
          From: env.CONTACT_EMAIL,
          To: email,
          Subject: 'Symbionis Studio — Merci pour votre message',
          HtmlBody: `
            <div style="font-family: 'DM Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; color: #4A5568; background-color: #ffffff;">
              <div style="text-align: center; margin-bottom: 32px;">
                <h1 style="font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 300; font-size: 28px; color: #4A5568; letter-spacing: 0.15em; margin: 0;">
                  SYMBIONIS STUDIO
                </h1>
                <div style="width: 60px; height: 1px; background-color: #C4A55A; margin: 16px auto;"></div>
              </div>
              <p style="font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-size: 18px; color: #7C9AAF; text-align: center; margin: 0 0 32px;">
                Merci pour votre message, ${safeNom}.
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
          MessageStream: 'outbound',
        }),
      });

      if (!confirm.ok) {
        const errorText = await confirm.text();
        console.error(`Postmark confirm failed [${confirm.status}]: ${errorText}`);
      }

      return json(200, { success: true, messageId: notifyData.MessageID });
    } catch (err) {
      console.error('Contact form error:', err);
      return json(500, { error: 'Unknown error' });
    }
  },
};
