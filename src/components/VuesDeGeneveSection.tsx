import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import lakesideImage from "@/assets/lakeside-walk.jpeg";
import countrysideImage from "@/assets/countryside-path.jpeg";

const panels = [
  { title: "Les Chemins de Campagne", image: countrysideImage, upcoming: false },
  { title: "La Promenade du Lac", image: lakesideImage, upcoming: false },
  { title: "Le Jardin Anglais et l'Horloge Fleurie", gradient: "linear-gradient(135deg, hsl(100 12% 67%) 0%, hsl(43 50% 56%) 100%)", upcoming: true },
  { title: "La Promenade du Jet d'Eau et les Ponts", gradient: "linear-gradient(135deg, hsl(201 22% 59%) 0%, hsl(201 22% 75%) 100%)", upcoming: true },
  { title: "Terrasse de la Vieille Ville et Marché", gradient: "linear-gradient(135deg, hsl(37 25% 74%) 0%, hsl(37 25% 60%) 100%)", upcoming: true },
  { title: "Moment Musical au Parc La Grange", gradient: "linear-gradient(135deg, hsl(100 20% 45%) 0%, hsl(37 25% 74%) 100%)", upcoming: true },
];

const VuesDeGeneveSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useScrollFadeIn();

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = dir === "left" ? -400 : 400;
    scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section id="vues-de-geneve" className="bg-parchment py-24 md:py-32 border-t border-gold/30 border-b border-gold/30">
      <div ref={sectionRef} className="section-fade-in">
        <div className="max-w-4xl mx-auto px-6 md:px-10 text-center mb-14">
          <h2 className="font-heading text-3xl md:text-5xl tracking-[0.1em] text-foreground mb-4" style={{ fontWeight: 300 }}>
            Vues de Genève
          </h2>
          <p className="font-body font-light italic text-base md:text-lg text-foreground/80 leading-relaxed mb-6">
            Notre première collection est un portrait panoramique de Genève — ses rives,
            ses campagnes, ses promeneurs, ses lumières. Six scènes inspirées de l'esprit
            Belle Époque, où chaque détail raconte la douceur de vivre au bord du lac.
          </p>
          <p className="font-body font-light text-sm text-foreground/60 leading-relaxed">
            Ces vues ne sont pas des reproductions. Elles sont des points de départ. Dans
            une commission, les couleurs évoluent, les détails s'adaptent, le panorama
            devient le vôtre.
          </p>
        </div>

        {/* Scroll controls */}
        <div className="relative max-w-7xl mx-auto">
          <button
            onClick={() => scroll("left")}
            className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 items-center justify-center rounded-full bg-card/80 backdrop-blur-sm shadow-sm text-foreground hover:text-gold transition-colors duration-300"
            aria-label="Précédent"
          >
            <ChevronLeft size={20} strokeWidth={1.5} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 items-center justify-center rounded-full bg-card/80 backdrop-blur-sm shadow-sm text-foreground hover:text-gold transition-colors duration-300"
            aria-label="Suivant"
          >
            <ChevronRight size={20} strokeWidth={1.5} />
          </button>

          {/* Scrollable gallery */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory px-6 md:px-14 pb-4"
            style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" } as React.CSSProperties}
          >
            {panels.map((panel, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[85vw] md:w-[560px] snap-center"
              >
                <div className="relative rounded-lg overflow-hidden shadow-sm">
                  {panel.image ? (
                    <img
                      src={panel.image}
                      alt={panel.title}
                      className="w-full aspect-[2/1] object-cover"
                    />
                  ) : (
                    <div
                      className="w-full aspect-[2/1]"
                      style={{ background: panel.gradient }}
                    />
                  )}
                  {panel.upcoming && (
                    <div className="absolute inset-0 bg-white/30 flex items-center justify-center">
                      <span className="font-body italic text-sm text-foreground/70 bg-card/80 backdrop-blur-sm px-4 py-1.5 rounded-full">
                        À venir
                      </span>
                    </div>
                  )}
                </div>
                <p className="font-heading text-lg md:text-xl tracking-wide text-foreground mt-4 text-center">
                  {panel.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VuesDeGeneveSection;
