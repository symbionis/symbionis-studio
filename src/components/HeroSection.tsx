import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { translations } from "@/i18n/translations";

const HeroSection = () => {
  const { t } = useLanguage();
  const h = translations.hero;

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, hsl(201 22% 45%) 0%, hsl(100 12% 55%) 50%, hsl(201 22% 50%) 100%)",
        }}
      />
      <div className="absolute inset-0 bg-black/35" />

      <div className="relative z-10 text-center px-6">
        <h1 className="font-heading text-3xl sm:text-5xl md:text-7xl tracking-[0.15em] sm:tracking-[0.25em] md:tracking-[0.3em] uppercase text-parchment mb-6">
          Symbionis Studio
        </h1>
        <p className="font-body font-light italic text-base sm:text-xl md:text-2xl text-parchment/90 mb-4">
          {t(h.subtitle)}
        </p>
        <p className="font-body text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase text-parchment/80">
          {t(h.location)}
        </p>
      </div>

      <a
        href="#atelier"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-parchment/70 animate-chevron-bounce"
        aria-label={t(h.scrollLabel)}
      >
        <ChevronDown size={28} strokeWidth={1} />
      </a>
    </section>
  );
};

export default HeroSection;
