import { useTranslation } from "react-i18next";
import { Linkedin, ArrowUp } from "react-feather";

const ICON_CLASSES =
  "flex h-9 w-9 items-center justify-center rounded-md border border-[#1d2733] text-[#8b98a5] transition-colors hover:border-emerald-400/50 hover:text-emerald-400";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer
      tabIndex={-1}
      className="border-t border-[#1d2733] bg-[#0a0e13] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-emerald-400"
    >
      <div className="mx-auto max-w-6xl px-6 py-10">
        <p className="mb-6 font-jmono text-xs text-[#5c6873]">
          <span className="text-emerald-400">$</span> exit 0
        </p>

        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="font-jmono text-xs text-[#5c6873]">
            &copy; {new Date().getFullYear()} &mdash;{" "}
            {t("Engineer.footer.built")}
          </p>

          <p className="font-jmono text-xs text-[#5c6873]">
            {t("Engineer.footer.stack")}
          </p>

          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com/in/sergio-david-full-stack"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("Engineer.a11y.linkedin")}
              className={ICON_CLASSES}
            >
              <Linkedin size={16} />
            </a>
            <button
              type="button"
              aria-label={t("Engineer.a11y.backToTop")}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className={ICON_CLASSES}
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
