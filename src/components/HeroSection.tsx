import { ChevronDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background gradient placeholder */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, hsl(201 22% 45%) 0%, hsl(100 12% 55%) 50%, hsl(201 22% 50%) 100%)",
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/35" />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <h1 className="font-heading text-3xl sm:text-5xl md:text-7xl tracking-[0.15em] sm:tracking-[0.25em] md:tracking-[0.3em] uppercase text-parchment mb-6">
          Symbionis Studio
        </h1>
        <p className="font-body font-light italic text-base sm:text-xl md:text-2xl text-parchment/90 mb-4">
          L'art du décor mural
        </p>
        <p className="font-body text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase text-parchment/80">
          Genève
        </p>
      </div>

      {/* Scroll indicator */}
      <a
        href="#atelier"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-parchment/70 animate-chevron-bounce"
        aria-label="Défiler vers le bas"
      >
        <ChevronDown size={28} strokeWidth={1} />
      </a>
    </section>
  );
};

export default HeroSection;
