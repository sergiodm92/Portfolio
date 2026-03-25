"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { animateScroll as scroll } from "react-scroll";
import * as Unicons from "@iconscout/react-unicons";
import i18n from "../../translate/i18n";

export default function Switcher() {
  const [scrollToTops, setScrollToTops] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [language, setLanguage] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("scroll", () => {
        setScrollToTops(window.scrollY >= 500);
      });
    }
    window.scrollTo(0, 0);
  }, []);

  const scrollToTop = () => {
    scroll.scrollToTop({ duration: 500, smooth: true });
  };

  useEffect(() => {
    if (language) {
      localStorage.setItem("language", language);
    }
  }, [language]);

  const changeLanguage = () => {
    const newLanguage = i18n.language === "es" ? "en" : "es";
    setLanguage(newLanguage);
    i18n.changeLanguage(newLanguage);
  };

  const toggleTheme = () => {
    if (document.documentElement.className.includes("dark")) {
      document.documentElement.className = "light";
      setIsDark(false);
    } else {
      document.documentElement.className = "dark";
      setIsDark(true);
    }
  };

  return (
    <>
      {/* Fixed bottom-left controls */}
      <div className="fixed bottom-5 left-5 z-10 flex flex-col gap-3">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="h-10 w-10 flex items-center justify-center rounded-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-blue-500/20 hover:border-blue-500/50 text-blue-500 hover:text-blue-400 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition-all duration-300"
          aria-label="Toggle theme"
        >
          {isDark ? <Unicons.UilSun width={18} /> : <Unicons.UilMoon width={18} />}
        </button>

        {/* Language toggle */}
        <button
          onClick={changeLanguage}
          className="h-10 w-10 flex items-center justify-center rounded-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-blue-500/20 hover:border-blue-500/50 text-blue-500 hover:text-blue-400 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition-all duration-300 text-xs font-bold uppercase"
          aria-label="Change language"
        >
          {i18n.language === "es" ? "EN" : "ES"}
        </button>
      </div>

      {/* Back to top — fixed bottom-right */}
      <Link
        href="#"
        onClick={scrollToTop}
        id="back-to-top"
        className={`${
          !scrollToTops
            ? "hidden"
            : "fixed z-10 bottom-5 right-5 h-10 w-10 flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-300"
        }`}
      >
        <Unicons.UilArrowUp width={18} />
      </Link>
    </>
  );
}
