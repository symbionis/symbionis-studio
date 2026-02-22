import { useLanguage } from "@/i18n/LanguageContext";
import { translations } from "@/i18n/translations";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-text py-12">
      <div className="text-center">
        <p className="font-heading text-lg tracking-[0.25em] uppercase text-parchment mb-2">
          Symbionis Studio
        </p>
        <p className="font-body font-light text-sm text-parchment/70 mb-4">
          {t(translations.footer.location)}
        </p>
        <p className="font-body text-xs text-parchment/50">
          © 2025 Symbionis Studio
        </p>
      </div>
    </footer>
  );
};

export default Footer;
