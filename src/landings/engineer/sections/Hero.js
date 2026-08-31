import { useTranslation } from "react-i18next";
import {
  MonoLabel,
  Section,
  Card,
  ButtonLink,
  StatusDot,
} from "../components/primitives";
import { getYearsOfExperience } from "@/Data/experience";
import { Counter } from "../components/Counter";

export default function Hero() {
  const { t } = useTranslation();
  const years = getYearsOfExperience();

  return (
    <Section id="hero" className="pt-16 md:pt-24">
      <div className="grid gap-12 items-center lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left column — headline */}
        <div data-animate="fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1">
            <StatusDot />
            <span className="font-jmono text-xs text-emerald-400">
              {t("Engineer.hero.available")}
            </span>
          </span>

          <div className="mt-6">
            <MonoLabel>{"// "}{t("Engineer.hero.kicker")}</MonoLabel>
          </div>

          <h1 className="mt-4 font-archivo font-black tracking-tight text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-[#e6edf3]">
            {t("Engineer.hero.headline1")}
            <br />
            <span className="text-emerald-400">
              {t("Engineer.hero.headline2")}
            </span>
            <span className="text-[#5c6873]" aria-hidden="true">
              _
            </span>
          </h1>

          <p className="mt-6 max-w-xl leading-relaxed text-[#8b98a5]">
            {t("Engineer.hero.subtitle")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ButtonLink href="#projects" variant="solid">
              {t("Engineer.hero.ctaProjects")}
            </ButtonLink>
            <ButtonLink href="#contact" variant="ghost">
              {t("Engineer.hero.ctaContact")}
            </ButtonLink>
          </div>
        </div>

        {/* Right column — terminal window */}
        <div data-animate="fade-up" data-delay="1">
          <Card className="overflow-hidden">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-[#1d2733] bg-[#121a23]">
              <span
                className="h-2.5 w-2.5 rounded-full bg-emerald-400/25"
                aria-hidden="true"
              />
              <span
                className="h-2.5 w-2.5 rounded-full bg-emerald-400/50"
                aria-hidden="true"
              />
              <span
                className="h-2.5 w-2.5 rounded-full bg-emerald-400/80"
                aria-hidden="true"
              />
              <span className="ml-3 font-jmono text-xs text-[#5c6873]">
                sergio@dev — zsh
              </span>
            </div>

            <div className="p-5 font-jmono text-[13px] leading-7">
              <p className="text-[#8b98a5]">
                <span className="text-emerald-400">$</span> whoami
              </p>
              <p className="text-[#e6edf3]">sergio.david</p>

              <p className="mt-2 text-[#8b98a5]">
                <span className="text-emerald-400">$</span> role
              </p>
              <p className="text-[#8b98a5]">
                {t("Engineer.hero.terminalRole")}
              </p>

              <p className="mt-2 text-[#8b98a5]">
                <span className="text-emerald-400">$</span> uptime --career
              </p>
              <p className="text-emerald-400">
                {t("Engineer.hero.terminalUptime", { years })}
              </p>

              <p className="mt-2 text-[#8b98a5]">
                <span className="text-emerald-400">$</span> status
              </p>
              <p className="flex items-center gap-2 text-[#8b98a5]">
                <StatusDot />
                <span className="text-emerald-400">
                  {t("Engineer.hero.available").toLowerCase()}
                </span>
              </p>

              <p className="mt-2">
                <span className="text-emerald-400">$</span>{" "}
                <span
                  className="inline-block h-4 w-2 align-middle bg-emerald-400 animate-pulse motion-reduce:animate-none"
                  aria-hidden="true"
                />
              </p>
            </div>
          </Card>
        </div>
      </div>

      {/* Stats strip */}
      <div
        data-animate="fade-up"
        data-delay="2"
        className="mt-16 grid grid-cols-3 divide-x divide-[#1d2733] border border-[#1d2733] rounded-lg bg-[#0e141b]"
      >
        <div className="px-6 py-5">
          <p className="font-archivo font-bold text-2xl md:text-3xl text-[#e6edf3]">
            <Counter value={years} suffix="+" />
          </p>
          <p className="mt-1 font-jmono text-[11px] uppercase tracking-widest text-[#5c6873]">
            {t("Engineer.hero.statsYears")}
          </p>
        </div>
        <div className="px-6 py-5">
          <p className="font-archivo font-bold text-2xl md:text-3xl text-[#e6edf3]">
            <Counter value={20} suffix="+" />
          </p>
          <p className="mt-1 font-jmono text-[11px] uppercase tracking-widest text-[#5c6873]">
            {t("Engineer.hero.statsProjects")}
          </p>
        </div>
        <div className="px-6 py-5">
          <p className="font-archivo font-bold text-2xl md:text-3xl text-[#e6edf3]">
            <Counter value={15} suffix="+" />
          </p>
          <p className="mt-1 font-jmono text-[11px] uppercase tracking-widest text-[#5c6873]">
            {t("Engineer.hero.statsCompanies")}
          </p>
        </div>
      </div>
    </Section>
  );
}
