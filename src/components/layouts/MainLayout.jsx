"use client";
import { I18nextProvider } from "react-i18next";
import useChangeLanguage from "../../hooks/useChangeLanguage";
import ScrollToTop from "../common/scroll-to-top/ScrollToTop";
import Switcher from "../common/swich/Switcher";
import { Footer } from "./Footer";
import Header from "./Header";
import { Toaster } from "react-hot-toast";
import i18n from "../../translate/i18n";

const MainLayout = ({ children }) => {
  useChangeLanguage();
  return (
    <I18nextProvider i18n={i18n}>
      <Header />
      {children}
      <Footer />
      <Switcher />
      <ScrollToTop />
      <Toaster
        toastOptions={{
          style: {
            background: "#0f172a",
            color: "#fff",
            border: "1px solid #ffa80f",
            padding: "1rem",
          },
          error: {
            icon: "⚠️",
          },
          success: {
            icon: "👏",
          },
          duration: 3000,
        }}
      />
    </I18nextProvider>
  );
};

export default MainLayout;
