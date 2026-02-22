import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import { useLanguage } from "@/i18n/LanguageContext";
import { translations } from "@/i18n/translations";

const AtelierSection = () => {
  const ref = useScrollFadeIn();
  const { t } = useLanguage();
  const a = translations.atelier;

  return (
    <section id="atelier" className="bg-parchment py-24 md:py-32 border-b border-gold/30">
      <div ref={ref} className="section-fade-in max-w-3xl mx-auto px-6 md:px-10">
        <p className="font-heading italic leading-relaxed text-lake-blue mb-12" style={{ fontSize: "1.5rem" }}>
          {t(a.quote)}
        </p>

        <p className="font-body font-light text-base md:text-lg leading-loose text-foreground mb-8">
          {t(a.p1)}
        </p>

        <p className="font-body font-light text-base md:text-lg leading-loose text-foreground mb-8">
          {t(a.p2)}
        </p>

        <p className="font-body font-light text-base md:text-lg leading-loose text-foreground">
          {t(a.p3)}
        </p>
      </div>
    </section>
  );
};

export default AtelierSection;
