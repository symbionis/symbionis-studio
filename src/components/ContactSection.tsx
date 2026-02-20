import { useState } from "react";
import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";

const ContactSection = () => {
  const ref = useScrollFadeIn();
  const [form, setForm] = useState({ nom: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder — no backend
    alert("Merci pour votre message. Nous vous répondrons dans les meilleurs délais.");
    setForm({ nom: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="bg-parchment py-24 md:py-32 border-t border-gold/30">
      <div ref={ref} className="section-fade-in w-full max-w-lg mx-auto px-5 md:px-10">
        <h2 className="font-heading text-3xl md:text-5xl tracking-[0.1em] text-foreground text-center mb-4" style={{ fontWeight: 300 }}>
          Engager la conversation
        </h2>
        <p className="font-body font-light italic text-center text-base text-foreground/70 mb-12">
          Chaque décor commence par un mot. Parlez-nous de votre espace.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            type="text"
            placeholder="Nom"
            required
            value={form.nom}
            onChange={(e) => setForm({ ...form, nom: e.target.value })}
            className="w-full px-4 py-3 bg-card border border-sandstone/60 rounded-md font-body font-light text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-lake-blue transition-colors duration-300"
          />
          <input
            type="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-3 bg-card border border-sandstone/60 rounded-md font-body font-light text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-lake-blue transition-colors duration-300"
          />
          <textarea
            placeholder="Message"
            required
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full px-4 py-3 bg-card border border-sandstone/60 rounded-md font-body font-light text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-lake-blue transition-colors duration-300 resize-none"
          />
          <div className="text-center mt-2">
            <button type="submit" className="btn-elegant">
              Envoyer
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
