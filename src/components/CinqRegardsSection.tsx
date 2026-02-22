import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import { useLanguage } from "@/i18n/LanguageContext";
import { translations } from "@/i18n/translations";
import heritageImg from "@/assets/cinq-heritage.jpg";
import impressionnismeImg from "@/assets/cinq-impressionnisme.jpg";
import artdecoImg from "@/assets/cinq-artdeco.jpg";
import minimalisteImg from "@/assets/cinq-minimaliste.jpg";
import botaniqueImg from "@/assets/cinq-botanique.jpg";

const images = [heritageImg, impressionnismeImg, artdecoImg, minimalisteImg, botaniqueImg];

const CinqRegardsSection = () => {
  const ref = useScrollFadeIn();
  const { t } = useLanguage();
  const c = translations.cinqRegards;

  return (
    <section id="cinq-regards" className="bg-parchment py-24 md:py-32 border-t border-gold/30 border-b border-gold/30">
      <div ref={ref} className="section-fade-in max-w-6xl mx-auto px-6 md:px-10">
        <h2 className="font-heading text-3xl md:text-5xl text-center tracking-[0.1em] text-foreground mb-4" style={{ fontWeight: 300 }}>
          {t(c.title)}
        </h2>
        <p className="font-body font-light italic text-center text-base md:text-lg text-foreground/80 max-w-3xl mx-auto mb-16 leading-relaxed">
          {t(c.intro)}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {c.styles.slice(0, 3).map((s, i) => (
            <StyleCard key={i} title={t(s.title)} subtitle={t(s.subtitle)} description={t(s.description)} image={images[i]} delay={i * 100} />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 max-w-4xl mx-auto">
          {c.styles.slice(3).map((s, i) => (
            <StyleCard key={i + 3} title={t(s.title)} subtitle={t(s.subtitle)} description={t(s.description)} image={images[i + 3]} delay={(i + 3) * 100} />
          ))}
        </div>
      </div>
    </section>
  );
};

interface StyleCardProps {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  delay: number;
}

const StyleCard = ({ title, subtitle, description, image, delay }: StyleCardProps) => (
  <div
    className="bg-card rounded-lg shadow-sm hover:shadow-md border border-transparent hover:border-gold/40 transition-all duration-300 overflow-hidden group"
    style={{ animationDelay: `${delay}ms` }}
  >
    <img
      src={image}
      alt={title}
      className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
    <div className="p-6">
      <h3 className="font-heading text-xl md:text-2xl tracking-wide text-foreground mb-1" style={{ fontWeight: 300 }}>
        {title}
      </h3>
      <p className="font-body italic text-sm text-lake-blue mb-3">{subtitle}</p>
      <p className="font-body font-light text-sm leading-relaxed text-foreground/60">
        {description}
      </p>
    </div>
  </div>
);

export default CinqRegardsSection;
