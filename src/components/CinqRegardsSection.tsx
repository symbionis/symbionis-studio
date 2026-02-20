import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import heritageImg from "@/assets/cinq-heritage.jpg";
import impressionnismeImg from "@/assets/cinq-impressionnisme.jpg";
import artdecoImg from "@/assets/cinq-artdeco.jpg";
import minimalisteImg from "@/assets/cinq-minimaliste.jpg";
import botaniqueImg from "@/assets/cinq-botanique.jpg";

const styles = [
  {
    title: "Héritage",
    subtitle: "Dans la tradition de Zuber et des grandes manufactures",
    description:
      "Les couleurs posées à plat, le trait fin, la patience du geste. Ici, chaque scène retrouve la grâce des panoramiques du XIXe siècle — ces décors qui transformaient les salons en voyages immobiles.",
    image: heritageImg,
  },
  {
    title: "Impressionnisme",
    subtitle: "Lumière, atmosphère, émotion",
    description:
      "La lumière qui tremble sur le lac. Les couleurs qui se fondent comme un souvenir. Ce regard emprunte aux impressionnistes leur don le plus précieux : rendre visible ce que l'on ressent.",
    gradient: "linear-gradient(135deg, hsl(201 22% 59%) 0%, hsl(260 20% 80%) 100%)",
  },
  {
    title: "Art Déco",
    subtitle: "L'élégance géométrique des années folles",
    description:
      "La ligne nette, le contraste affirmé, la géométrie qui structure le rêve. Un regard qui capture l'énergie et le glamour de l'entre-deux-guerres — l'affiche de voyage devenue décor monumental.",
    gradient: "linear-gradient(135deg, hsl(215 14% 34%) 0%, hsl(43 50% 56%) 100%)",
  },
  {
    title: "Contemporain Minimaliste",
    subtitle: "La modernité du silence",
    description:
      "Peu de couleurs. Peu de lignes. Beaucoup de souffle. Ce regard contemporain révèle l'architecture par la retenue — chaque élément compte parce que rien n'est superflu.",
    gradient: "linear-gradient(135deg, hsl(0 0% 100%) 0%, hsl(0 0% 90%) 100%)",
  },
  {
    title: "Botanique Romantique",
    subtitle: "Le jardin comme paradis retrouvé",
    description:
      "La nature luxuriante, le feuillage généreux, le jardin comme paradis retrouvé. Un regard qui invite la végétation à franchir le seuil — et à transformer l'intérieur en paysage vivant.",
    gradient: "linear-gradient(135deg, hsl(100 12% 67%) 0%, hsl(140 20% 35%) 100%)",
  },
];

const CinqRegardsSection = () => {
  const ref = useScrollFadeIn();

  return (
    <section id="cinq-regards" className="bg-warm-white py-24 md:py-36">
      <div ref={ref} className="section-fade-in max-w-6xl mx-auto px-6 md:px-10">
        <h2 className="font-heading text-3xl md:text-5xl text-center tracking-[0.1em] text-foreground mb-4">
          Les Cinq Regards
        </h2>
        <p className="font-body font-light italic text-center text-base md:text-lg text-foreground/80 max-w-3xl mx-auto mb-16 leading-relaxed">
          Cinq regards sur le monde. Cinq langages visuels. Une seule exigence :
          que chaque décor soit une œuvre à part entière.
        </p>

        {/* Grid: 3 + 2 centered */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {styles.slice(0, 3).map((s, i) => (
            <StyleCard key={i} {...s} delay={i * 100} />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 max-w-4xl mx-auto">
          {styles.slice(3).map((s, i) => (
            <StyleCard key={i + 3} {...s} delay={(i + 3) * 100} />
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
  gradient: string;
  delay: number;
}

const StyleCard = ({ title, subtitle, description, gradient, delay }: StyleCardProps) => (
  <div
    className="bg-card rounded-lg shadow-sm hover:shadow-md border border-transparent hover:border-gold/40 transition-all duration-300 overflow-hidden group"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div
      className="h-48 w-full transition-transform duration-500 group-hover:scale-105"
      style={{ background: gradient }}
    />
    <div className="p-6">
      <h3 className="font-heading text-xl md:text-2xl tracking-wide text-foreground mb-1">
        {title}
      </h3>
      <p className="font-body italic text-sm text-lake-blue mb-3">{subtitle}</p>
      <p className="font-body font-light text-sm leading-relaxed text-foreground/80">
        {description}
      </p>
    </div>
  </div>
);

export default CinqRegardsSection;
