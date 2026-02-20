import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import lakesideImage from "@/assets/lakeside-walk.jpeg";
import countrysideImage from "@/assets/countryside-path.jpeg";

interface Panel {
  title: string;
  image?: string;
  gradient?: string;
  upcoming: boolean;
}

const panels: Panel[] = [
  { title: "Les Chemins de Campagne", image: countrysideImage, upcoming: false },
  { title: "La Promenade du Lac", image: lakesideImage, upcoming: false },
  { title: "Le Jardin Anglais et l'Horloge Fleurie", gradient: "linear-gradient(135deg, hsl(100 12% 67%) 0%, hsl(43 50% 56%) 100%)", upcoming: true },
  { title: "La Promenade du Jet d'Eau et les Ponts", gradient: "linear-gradient(135deg, hsl(201 22% 59%) 0%, hsl(201 22% 75%) 100%)", upcoming: true },
  { title: "Terrasse de la Vieille Ville et Marché", gradient: "linear-gradient(135deg, hsl(37 25% 74%) 0%, hsl(37 25% 60%) 100%)", upcoming: true },
  { title: "Moment Musical au Parc La Grange", gradient: "linear-gradient(135deg, hsl(100 20% 45%) 0%, hsl(37 25% 74%) 100%)", upcoming: true },
];

/* ─── Full-screen Panoramic Viewer ─── */
const PanoramicViewer = ({
  panel,
  index,
  total,
  onClose,
  onPrev,
  onNext,
}: {
  panel: Panel;
  index: number;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) => {
  const imageContainerRef = useRef<HTMLDivElement>(null);

  // Mouse drag-to-scroll
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const scrollStartX = useRef(0);

  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    dragStartX.current = e.clientX;
    scrollStartX.current = imageContainerRef.current?.scrollLeft ?? 0;
    e.preventDefault();
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !imageContainerRef.current) return;
    const dx = e.clientX - dragStartX.current;
    imageContainerRef.current.scrollLeft = scrollStartX.current - dx;
  };

  const onMouseUp = () => { isDragging.current = false; };

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onNext, onPrev]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  // Reset scroll on panel change
  useEffect(() => {
    if (imageContainerRef.current) {
      imageContainerRef.current.scrollLeft = 0;
    }
  }, [index]);

  return (
    <div
      className="fixed inset-0 z-[200] bg-black flex flex-col select-none"
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-4 z-10 absolute top-0 left-0 right-0 bg-gradient-to-b from-black/60 to-transparent">
        <p className="font-heading text-parchment/90 tracking-[0.15em] text-base md:text-lg" style={{ fontWeight: 300 }}>
          {panel.title}
        </p>
        <div className="flex items-center gap-4">
          <span className="font-body text-xs text-parchment/50 tracking-widest">
            {index + 1} / {total}
          </span>
          <button
            onClick={onClose}
            className="text-parchment/70 hover:text-parchment transition-colors duration-300"
            aria-label="Fermer"
          >
            <X size={22} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Main image area — horizontally scrollable, draggable on desktop, native touch scroll on mobile */}
      <div
        ref={imageContainerRef}
        className="flex-1 overflow-x-scroll overflow-y-hidden"
        style={{
          scrollbarWidth: "none",
          WebkitOverflowScrolling: "touch",
          cursor: isDragging.current ? "grabbing" : "grab",
        } as React.CSSProperties}
        onMouseDown={onMouseDown}
      >
        {panel.image ? (
          <img
            src={panel.image}
            alt={panel.title}
            className="h-full w-auto max-w-none block"
            draggable={false}
          />
        ) : (
          <div
            className="h-full flex items-center justify-center"
            style={{ background: panel.gradient, minWidth: "100vw" }}
          >
            {panel.upcoming && (
              <span className="font-body italic text-foreground/70 bg-card/80 backdrop-blur-sm px-6 py-2 rounded-full text-sm">
                À venir
              </span>
            )}
          </div>
        )}
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

      {/* Navigation arrows — panel change */}
      {index > 0 && (
        <button
          onClick={onPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-sm text-parchment hover:bg-black/70 transition-all duration-300"
          aria-label="Panneau précédent"
        >
          <ChevronLeft size={22} strokeWidth={1.5} />
        </button>
      )}
      {index < total - 1 && (
        <button
          onClick={onNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-sm text-parchment hover:bg-black/70 transition-all duration-300"
          aria-label="Panneau suivant"
        >
          <ChevronRight size={22} strokeWidth={1.5} />
        </button>
      )}

      {/* Scroll hint */}
      {panel.image && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none">
          <span className="font-body text-xs tracking-[0.2em] uppercase text-parchment/50">
            Faites défiler
          </span>
          <div className="flex gap-1 items-center text-parchment/40">
            <ChevronLeft size={14} strokeWidth={1} />
            <div className="w-8 h-px bg-parchment/40" />
            <ChevronRight size={14} strokeWidth={1} />
          </div>
        </div>
      )}

      {/* Dots indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {panels.map((_, i) => (
          <div
            key={i}
            className={`rounded-full transition-all duration-300 ${
              i === index
                ? "w-5 h-1.5 bg-parchment"
                : "w-1.5 h-1.5 bg-parchment/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

/* ─── Main Section ─── */
const VuesDeGeneveSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useScrollFadeIn();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === "left" ? -400 : 400, behavior: "smooth" });
  };

  const handleClose = useCallback(() => setOpenIndex(null), []);
  const handlePrev = useCallback(() => setOpenIndex((i) => (i !== null && i > 0 ? i - 1 : i)), []);
  const handleNext = useCallback(() => setOpenIndex((i) => (i !== null && i < panels.length - 1 ? i + 1 : i)), []);

  return (
    <>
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

            {/* Scrollable thumbnail gallery */}
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory px-6 md:px-14 pb-4"
              style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" } as React.CSSProperties}
            >
              {panels.map((panel, i) => (
                <div key={i} className="flex-shrink-0 w-[85vw] md:w-[560px] snap-center">
                  <div
                    className={`relative rounded-lg overflow-hidden shadow-sm group cursor-pointer`}
                    onClick={() => setOpenIndex(i)}
                  >
                    {panel.image ? (
                      <img
                        src={panel.image}
                        alt={panel.title}
                        className="w-full aspect-[2/1] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        draggable={false}
                      />
                    ) : (
                      <div
                        className="w-full aspect-[2/1] transition-transform duration-500 group-hover:scale-[1.02]"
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
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-body text-xs tracking-[0.2em] uppercase text-parchment bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full">
                        Agrandir
                      </span>
                    </div>
                  </div>
                  <p className="font-heading text-lg md:text-xl tracking-wide text-foreground mt-4 text-center" style={{ fontWeight: 300 }}>
                    {panel.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full-screen viewer */}
      {openIndex !== null && (
        <PanoramicViewer
          panel={panels[openIndex]}
          index={openIndex}
          total={panels.length}
          onClose={handleClose}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </>
  );
};

export default VuesDeGeneveSection;
