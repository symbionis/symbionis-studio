import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";

const AtelierSection = () => {
  const ref = useScrollFadeIn();

  return (
    <section id="atelier" className="bg-parchment py-24 md:py-32 border-b border-gold/30">
      <div ref={ref} className="section-fade-in max-w-3xl mx-auto px-6 md:px-10">
        <p className="font-heading italic leading-relaxed text-lake-blue mb-12" style={{ fontSize: "1.5rem" }}>
          « Il y a des murs qui attendent. Qui attendent qu'on leur donne une voix,
          une lumière, une histoire qui n'appartient qu'à eux. »
        </p>

        <p className="font-body font-light text-base md:text-lg leading-loose text-foreground mb-8">
          Symbionis Studio est né de cette conviction : qu'un décor mural n'est pas
          un ornement — c'est une rencontre entre un lieu et une vision. Chaque espace
          possède une âme. Notre rôle est de la révéler.
        </p>

        <p className="font-body font-light text-base md:text-lg leading-loose text-foreground mb-8">
          Nous ne créons pas depuis un catalogue. Nous créons depuis une conversation
          — avec l'architecture, avec la lumière, avec ceux qui habitent les lieux.
          Chaque commission est une œuvre originale, conçue pour un espace unique,
          réalisée en impression muséale ou peinte à la main.
        </p>

        <p className="font-body font-light text-base md:text-lg leading-loose text-foreground">
          Atelier de création ancré dans la tradition des arts décoratifs français,
          Symbionis Studio puise dans deux siècles d'héritage panoramique — de Zuber
          aux impressionnistes, de l'Art Déco au minimalisme contemporain — pour
          composer des décors qui traversent le temps.
        </p>
      </div>
    </section>
  );
};

export default AtelierSection;
