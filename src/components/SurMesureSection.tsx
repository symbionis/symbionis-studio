import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";

const SurMesureSection = () => {
  const ref = useScrollFadeIn();

  return (
    <section id="sur-mesure" className="bg-warm-white py-24 md:py-32 border-t border-gold/30 border-b border-gold/30"><!-- warm-white -->
      <div ref={ref} className="section-fade-in max-w-3xl mx-auto px-6 md:px-10 text-center">
        <h2 className="font-heading text-3xl md:text-5xl tracking-[0.1em] text-foreground mb-12" style={{ fontWeight: 300 }}>
          Sur Mesure
        </h2>

        <p className="font-heading italic leading-relaxed text-lake-blue mb-10" style={{ fontSize: "1.5rem", fontWeight: 300 }}>
          Chaque commission commence par une rencontre.
        </p>

        <p className="font-body font-light text-base md:text-lg leading-loose text-foreground mb-8">
          Votre espace, votre lumière, votre histoire — ce sont eux qui dessinent le
          brief. Nous ne proposons pas un produit. Nous proposons une collaboration, où
          le décor naît du dialogue entre votre vision et notre savoir-faire.
        </p>

        <p className="font-body font-light text-base md:text-lg leading-loose text-foreground mb-12">
          Que ce soit pour une résidence privée, un hôtel, un bureau ou un lieu
          d'exception, chaque œuvre est conçue une seule fois, pour un seul lieu.
        </p>

        <a href="#contact" className="btn-elegant">
          Engager la conversation
        </a>
      </div>
    </section>
  );
};

export default SurMesureSection;
