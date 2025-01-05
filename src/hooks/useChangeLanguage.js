"use client";
import { useEffect } from "react";
import i18n from "../translate/i18n";


const useChangeLanguage = () => {
  useEffect(() => {
    const userLanguage = navigator.language;
    i18n.changeLanguage(userLanguage);
  }, []);
};

export default useChangeLanguage;
