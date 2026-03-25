import { useState } from "react";
import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import { useLanguage } from "@/i18n/LanguageContext";
import { translations } from "@/i18n/translations";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const ContactSection = () => {
  const ref = useScrollFadeIn();
  const { t, lang } = useLanguage();
  const c = translations.contact;
  const [form, setForm] = useState({ nom: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    try {
      const { data, error } = await supabase.functions.invoke("send-contact-email", {
        body: form,
      });

      if (error) throw error;

      toast.success(t(c.thanks));
      setForm({ nom: "", email: "", message: "" });
    } catch (err) {
      console.error("Send error:", err);
      toast.error(
        lang === "fr"
          ? "Une erreur est survenue. Veuillez réessayer."
          : "Something went wrong. Please try again."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="bg-parchment py-24 md:py-32 border-t border-gold/30">
      <div ref={ref} className="section-fade-in w-full max-w-lg mx-auto px-5 md:px-10">
        <h2 className="font-heading text-3xl md:text-5xl tracking-[0.1em] text-foreground text-center mb-4" style={{ fontWeight: 300 }}>
          {t(c.title)}
        </h2>
        <p className="font-body font-light italic text-center text-base text-foreground/70 mb-12">
          {t(c.subtitle)}
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            type="text"
            placeholder={t(c.name)}
            required
            value={form.nom}
            onChange={(e) => setForm({ ...form, nom: e.target.value })}
            className="w-full px-4 py-3 bg-card border border-sandstone/60 rounded-md font-body font-light text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-lake-blue transition-colors duration-300"
          />
          <input
            type="email"
            placeholder={t(c.email)}
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-3 bg-card border border-sandstone/60 rounded-md font-body font-light text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-lake-blue transition-colors duration-300"
          />
          <textarea
            placeholder={t(c.message)}
            required
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full px-4 py-3 bg-card border border-sandstone/60 rounded-md font-body font-light text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-lake-blue transition-colors duration-300 resize-none"
          />
          <div className="text-center mt-2">
            <button type="submit" className="btn-elegant" disabled={sending}>
              {sending
                ? (lang === "fr" ? "Envoi en cours…" : "Sending…")
                : t(c.send)}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
