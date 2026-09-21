import { useState } from "react";
import { useTranslation } from "react-i18next";
import { GitHub, Linkedin, Menu, X } from "react-feather";
import i18n from "@/translate/i18n";
import { Logo } from "../components/Logo";

const NAV_LINKS = [
  { num: "01", id: "principles", key: "Engineer.nav.principles" },
  { num: "02", id: "stack", key: "Engineer.nav.stack" },
  { num: "03", id: "experience", key: "Engineer.nav.experience" },
  { num: "04", id: "projects", key: "Engineer.nav.projects" },
  { num: "05", id: "contributions", key: "Engineer.nav.contributions" },
  { num: "06", id: "contact", key: "Engineer.nav.contact" },
];

const GITHUB_URL = "https://github.com/sergiodm92";
const LINKEDIN_URL = "https://www.linkedin.com/in/sergio-david-full-stack";

export default function Nav() {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const changeLanguage = () => {
    const newLanguage = i18n.language === "es" ? "en" : "es";
    i18n.changeLanguage(newLanguage);
    localStorage.setItem("language", newLanguage);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0a0e13]/85 backdrop-blur border-b border-[#1d2733]">
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#"
          onClick={scrollToTop}
          className="flex items-center gap-2.5 font-jmono text-sm text-[#e6edf3] hover:text-emerald-400 transition-colors"
        >
          <Logo size={28} />
          <span>
            <span className="text-emerald-400">~/</span>
            david.sergio
            <span
              className="text-emerald-400 animate-pulse motion-reduce:animate-none"
              aria-hidden="true"
            >
              _
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="font-jmono text-xs uppercase tracking-widest text-[#8b98a5] hover:text-emerald-400 transition-colors"
            >
              <span className="text-[#5c6873]">{link.num}.</span> {t(link.key)}
            </a>
          ))}
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={changeLanguage}
            aria-label={t("Engineer.a11y.changeLanguage")}
            className="font-jmono text-xs text-[#8b98a5] border border-[#1d2733] rounded-md px-2.5 py-1.5 hover:border-emerald-400/50 hover:text-emerald-400 transition-colors"
          >
            {i18n.language === "es" ? "EN" : "ES"}
          </button>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("Engineer.a11y.github")}
            className="text-[#8b98a5] hover:text-emerald-400 transition-colors p-1.5"
          >
            <GitHub size={16} />
          </a>

          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("Engineer.a11y.linkedin")}
            className="text-[#8b98a5] hover:text-emerald-400 transition-colors p-1.5"
          >
            <Linkedin size={16} />
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={
              menuOpen
                ? t("Engineer.a11y.closeMenu")
                : t("Engineer.a11y.openMenu")
            }
            aria-expanded={menuOpen}
            className="md:hidden text-[#8b98a5] hover:text-emerald-400 transition-colors p-1.5"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      {menuOpen && (
        <nav
          className="md:hidden bg-[#0e141b] border-b border-[#1d2733]"
          aria-label="Mobile"
        >
          <div className="mx-auto max-w-6xl px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className="font-jmono text-xs uppercase tracking-widest text-[#8b98a5] hover:text-emerald-400 transition-colors"
              >
                <span className="text-[#5c6873]">{link.num}.</span>{" "}
                {t(link.key)}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
