"use client";
import React, { useEffect, useState } from "react";
import * as Unicons from "@iconscout/react-unicons";
import i18n from "../../../translate/i18n";

export default function Switcher() {

  const [language, setLanguage] = useState("");

  // Leer idioma inicial de localStorage
  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") || i18n.language;
    setLanguage(savedLanguage);
    i18n.changeLanguage(savedLanguage);
  }, []);

  const changeLanguage = () => {
    const newLanguage = i18n.language === "es" ? "en" : "es";
    setLanguage(newLanguage);
    localStorage.setItem("language", newLanguage);
    i18n.changeLanguage(newLanguage);
  };

  const changeMode = (mode, event) => {
    switch (mode) {
      case "mode":
        document.documentElement.classList.toggle("dark");
        document.documentElement.classList.toggle("light");
        break;
      case "layout":
        document.documentElement.dir =
          event.target?.innerText === "LTR" ? "ltr" : "rtl";
        break;
      default:
        break;
    }
  };

  return (
    <>
      {/* Switcher */}
      <div style={{ position: "fixed", top: "6rem", right: "0" }}>
        {/* Tema (Claro/Oscuro) */}
        <div className="flex">
          <span className="relative inline-block rotate-90">
            <input
              type="checkbox"
              className="checkbox opacity-0 absolute"
              id="chk"
              onClick={(event) => changeMode("mode", event)}
            />
            <label
              className="label bg-slate-900 dark:bg-white shadow dark:shadow-gray-800 cursor-pointer rounded-full flex justify-between items-center p-1 w-14 h-8"
              htmlFor="chk"
            >
              <Unicons.UilMoon
                width={18}
                className="text-[20px] text-yellow-500"
              />
              <Unicons.UilSun
                width={18}
                className="text-[20px] text-yellow-500"
              />
              <span className="ball bg-white dark:bg-slate-900 rounded-full absolute top-[2px] left-[2px] w-7 h-7"></span>
            </label>
          </span>
        </div>

        {/* Idioma */}
        <div className="flex mt-8">
          <span className="relative inline-block rotate-90">
            <input
              type="checkbox"
              className="checkbox opacity-0 absolute"
              id="lng"
              onClick={changeLanguage}
            />
            <label
              className="label bg-slate-900 dark:bg-white shadow dark:shadow-gray-800 cursor-pointer rounded-full flex justify-between items-center p-1 w-14 h-8"
              htmlFor="lng"
            >
              <Unicons.UilGlobe
                width={18}
                className="text-[20px] text-yellow-500"
              />
              <Unicons.UilGlobe
                width={18}
                className="text-[20px] text-yellow-500"
              />
              <span className="ball bg-white dark:bg-slate-900 rounded-full absolute top-[2px] left-[2px] w-7 h-7"></span>
            </label>
          </span>
        </div>
      </div>

    </>
  );
}
