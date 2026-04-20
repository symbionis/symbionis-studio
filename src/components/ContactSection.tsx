import { useState, useEffect, useRef, forwardRef } from "react";
import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import { useLanguage } from "@/i18n/LanguageContext";
import { translations } from "@/i18n/translations";

type FieldKey = "nom" | "email" | "message";

const ContactSection = forwardRef<HTMLElement>((_, forwardedRef) => {
  const scrollRef = useScrollFadeIn();
  const { t, lang } = useLanguage();
  const c = translations.contact;

  const [form, setForm] = useState({ nom: "", email: "", message: "" });
  const [touched, setTouched] = useState<Record<FieldKey, boolean>>({ nom: false, email: false, message: false });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const sentTimer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => { if (sentTimer.current) clearTimeout(sentTimer.current); }, []);

  const validate = (field: FieldKey, value: string): string => {
    if (!value.trim()) {
      return lang === "fr" ? "Ce champ est requis" : "This field is required";
    }
    if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return lang === "fr" ? "Adresse email invalide" : "Invalid email address";
    }
    if (field === "message" && value.trim().length < 10) {
      return lang === "fr" ? "Veuillez écrire au moins 10 caractères" : "Please write at least 10 characters";
    }
    return "";
  };

  const getError = (field: FieldKey) => touched[field] ? validate(field, form[field]) : "";

  const isValid = (["nom", "email", "message"] as FieldKey[]).every(
    (f) => !validate(f, form[f])
  );

  const handleBlur = (field: FieldKey) => setTouched((p) => ({ ...p, [field]: true }));

  const handleChange = (field: FieldKey, value: string) => {
    setForm((p) => ({ ...p, [field]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ nom: true, email: true, message: true });
    if (!isValid) return;

    setSending(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Request failed");
      }

      setSent(true);
      setForm({ nom: "", email: "", message: "" });
      setTouched({ nom: false, email: false, message: false });
      sentTimer.current = setTimeout(() => setSent(false), 6000);
    } catch (err) {
      console.error("Send error:", err);
      setError(
        lang === "fr"
          ? "Une erreur est survenue. Veuillez réessayer."
          : "Something went wrong. Please try again."
      );
    } finally {
      setSending(false);
    }
  };

  const fieldClass = (field: FieldKey) =>
    `w-full px-4 py-3 bg-card border rounded-md font-body font-light text-foreground 
     placeholder:text-muted-foreground/50 focus:outline-none transition-all duration-300
     ${getError(field)
       ? "border-destructive/60 focus:border-destructive"
       : "border-secondary/60 focus:border-primary"
     }`;

  return (
    <section
      id="contact"
      ref={forwardedRef}
      className="bg-parchment py-24 md:py-32 border-t border-gold/30"
    >
      <div ref={scrollRef} className="section-fade-in w-full max-w-lg mx-auto px-5 md:px-10">
        <h2
          className="font-heading text-3xl md:text-5xl tracking-[0.1em] text-foreground text-center mb-4"
          style={{ fontWeight: 300 }}
        >
          {t(c.title)}
        </h2>
        <p className="font-body font-light italic text-center text-base text-foreground/70 mb-12">
          {t(c.subtitle)}
        </p>

        {/* Success state */}
        <div
          className={`transition-all duration-500 overflow-hidden ${
            sent ? "max-h-40 opacity-100 mb-8" : "max-h-0 opacity-0"
          }`}
        >
          <div className="text-center py-6 border border-accent/40 rounded-md bg-accent/5">
            <div className="text-accent text-2xl mb-2">✓</div>
            <p className="font-heading italic text-primary text-lg">
              {t(c.thanks)}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
          {/* Name */}
          <div className="relative">
            <input
              type="text"
              placeholder={t(c.name)}
              value={form.nom}
              onChange={(e) => handleChange("nom", e.target.value)}
              onBlur={() => handleBlur("nom")}
              className={fieldClass("nom")}
            />
            <FieldError message={getError("nom")} />
          </div>

          {/* Email */}
          <div className="relative">
            <input
              type="email"
              placeholder={t(c.email)}
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              onBlur={() => handleBlur("email")}
              className={fieldClass("email")}
            />
            <FieldError message={getError("email")} />
          </div>

          {/* Message */}
          <div className="relative">
            <textarea
              placeholder={t(c.message)}
              rows={5}
              value={form.message}
              onChange={(e) => handleChange("message", e.target.value)}
              onBlur={() => handleBlur("message")}
              className={`${fieldClass("message")} resize-none`}
            />
            <FieldError message={getError("message")} />
          </div>

          {/* Error banner */}
          <div
            className={`transition-all duration-300 overflow-hidden ${
              error ? "max-h-16 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <p className="text-sm text-destructive text-center py-2">{error}</p>
          </div>

          {/* Submit */}
          <div className="text-center mt-1">
            <button
              type="submit"
              disabled={sending}
              className="btn-elegant disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {sending ? (
                <span className="inline-flex items-center gap-2">
                  <span className="h-3.5 w-3.5 border border-current border-t-transparent rounded-full animate-spin" />
                  {lang === "fr" ? "Envoi…" : "Sending…"}
                </span>
              ) : (
                t(c.send)
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
});

ContactSection.displayName = "ContactSection";

/* Inline animated field error */
const FieldError = ({ message }: { message: string }) => (
  <div
    className={`transition-all duration-300 overflow-hidden ${
      message ? "max-h-8 opacity-100 mt-1.5" : "max-h-0 opacity-0 mt-0"
    }`}
  >
    <p className="text-xs text-destructive font-body pl-1">{message}</p>
  </div>
);

export default ContactSection;
