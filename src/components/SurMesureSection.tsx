import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import { useLanguage } from "@/i18n/LanguageContext";
import { translations } from "@/i18n/translations";

const SurMesureSection = () => {
  const ref = useScrollFadeIn();
  const { t } = useLanguage();
  const s = translations.surMesure;

  return (
    <section id="sur-mesure" className="bg-warm-white py-24 md:py-32 border-t border-gold/30 border-b border-gold/30">
      <div ref={ref} className="section-fade-in max-w-3xl mx-auto px-6 md:px-10 text-center">
        <h2 className="font-heading text-3xl md:text-5xl tracking-[0.1em] text-foreground mb-12" style={{ fontWeight: 300 }}>
          {t(s.title)}
        </h2>

        <p className="font-heading italic leading-relaxed text-lake-blue mb-10" style={{ fontSize: "1.5rem", fontWeight: 300 }}>
          {t(s.intro)}
        </p>

        <p className="font-body font-light text-base md:text-lg leading-loose text-foreground mb-8">
          {t(s.p1)}
        </p>

        <p className="font-body font-light text-base md:text-lg leading-loose text-foreground mb-12">
          {t(s.p2)}
        </p>

        <a href="#contact" className="btn-elegant">
          {t(s.cta)}
        </a>
      </div>
    </section>
  );
};

export default SurMesureSection;
