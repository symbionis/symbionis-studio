import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { translations } from "@/i18n/translations";

const navLinks = [
  { key: "atelier" as const, href: "#atelier" },
  { key: "vuesDeGeneve" as const, href: "#vues-de-geneve" },
  { key: "cinqRegards" as const, href: "#cinq-regards" },
  { key: "surMesure" as const, href: "#sur-mesure" },
  { key: "contact" as const, href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, toggleLang, t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
          scrolled ? "bg-parchment/95 backdrop-blur-sm shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-4">
          <a
            href="#"
            className={`font-heading text-xl tracking-[0.25em] uppercase transition-colors duration-300 ${
              scrolled ? "text-foreground" : "text-parchment"
            }`}
          >
            Symbionis Studio
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`font-body text-xs tracking-[0.15em] uppercase transition-colors duration-300 hover:text-gold ${
                    scrolled ? "text-foreground" : "text-parchment"
                  }`}
                >
                  {t(translations.nav[link.key])}
                </a>
              </li>
            ))}

            {/* Language toggle */}
            <li>
              <button
                onClick={toggleLang}
                className={`font-body text-xs tracking-[0.15em] uppercase transition-colors duration-300 hover:text-gold border border-current/30 px-2 py-0.5 rounded ${
                  scrolled ? "text-foreground" : "text-parchment"
                }`}
                aria-label="Toggle language"
              >
                {lang === "fr" ? "EN" : "FR"}
              </button>
            </li>
          </ul>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden transition-colors duration-300 z-[110] relative ${
              mobileOpen ? "text-foreground" : scrolled ? "text-foreground" : "text-parchment"
            }`}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {/* Mobile full-screen overlay */}
      <div
        className={`fixed inset-0 z-[99] bg-parchment flex flex-col items-center justify-center transition-all duration-500 md:hidden ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNavClick(link.href)}
                className="font-heading text-2xl tracking-[0.2em] text-foreground hover:text-gold transition-colors duration-300"
                style={{ fontWeight: 300 }}
              >
                {t(translations.nav[link.key])}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={toggleLang}
              className="font-body text-sm tracking-[0.15em] uppercase text-foreground hover:text-gold transition-colors duration-300 border border-foreground/30 px-4 py-1 rounded"
            >
              {lang === "fr" ? "English" : "Français"}
            </button>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
