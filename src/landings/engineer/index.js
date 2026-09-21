import { useEffect, useState } from "react";
import { archivo, jetbrainsMono } from "./fonts";
import { useScrollAnimation } from "@/common/hooks/useScrollAnimation";
import i18n from "@/translate/i18n";
import Seo from "./components/Seo";
import { BinaryField } from "./components/BinaryField";
import Nav from "./sections/Nav";
import Hero from "./sections/Hero";
import Principles from "./sections/Principles";
import Stack from "./sections/Stack";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Contributions from "./sections/Contributions";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

/**
 * Engineer landing — blueprint/terminal aesthetic, dark-first.
 * Self-contained: own fonts, nav and footer. Reuses global data
 * (@/Data/*) and i18n (Engineer.* namespace).
 */
const EngineerLanding = () => {
  // GlobalLoader marks <html data-booted> and fires "app:booted" once its own
  // floor+fonts.ready promise resolves. Gating the reveal system on that,
  // instead of on hydration, is what lets the hero terminal's boot (and every
  // other fade-up) happen once the loader is actually gone rather than behind
  // it — see the comment in GlobalLoader.js's dismiss effect.
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    if (document.documentElement.hasAttribute("data-booted")) {
      setBooted(true);
      return undefined;
    }
    const onBoot = () => setBooted(true);
    window.addEventListener("app:booted", onBoot, { once: true });
    // Safety net: the loader's own promise already bounds this to a few
    // hundred ms in the overwhelming case, but if `fonts.ready` hangs (rare
    // browser bug) the reveal system should recover instead of leaving the
    // whole page permanently invisible.
    const fallback = setTimeout(onBoot, 4000);
    return () => {
      window.removeEventListener("app:booted", onBoot);
      clearTimeout(fallback);
    };
  }, []);

  useScrollAnimation(booted);

  useEffect(() => {
    const stored = localStorage.getItem("language");
    if (stored && stored !== i18n.language) {
      i18n.changeLanguage(stored);
    }
  }, []);

  return (
    <div
      className={`${archivo.variable} ${jetbrainsMono.variable} relative min-h-screen bg-[#0a0e13] font-archivo text-[#e6edf3] antialiased selection:bg-emerald-400/30`}
    >
      <Seo />

      {/* Blueprint grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(52, 211, 153, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(52, 211, 153, 0.035) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)",
        }}
      />

      {/* Binary field — same layer as the grid, only visible while scrolling */}
      <BinaryField />

      <div className="relative z-1">
        <Nav />
        <main>
          <Hero />
          <Principles />
          <Stack />
          <Experience />
          <Projects />
          <Contributions />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default EngineerLanding;
