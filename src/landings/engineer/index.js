import { useEffect } from "react";
import Head from "next/head";
import { archivo, jetbrainsMono } from "./fonts";
import { useScrollAnimation } from "@/common/hooks/useScrollAnimation";
import i18n from "@/translate/i18n";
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
  useScrollAnimation(true);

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
      <Head>
        <title>Sergio David — Software Engineer</title>
        <meta
          name="description"
          content="Full-stack software engineer focused on clean architecture, scalability and security. React, Next.js, Node.js, TypeScript."
        />
        {/* SVG icon where supported; public/favicon.ico stays the fallback. */}
        <link rel="icon" href="/logo.svg" type="image/svg+xml" />
      </Head>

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
