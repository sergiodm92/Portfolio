"use client";
import "../app/assets/css/tailwind.css";
import "../app/assets/css/materialdesignicons.min.css";
import { Poppins } from "next/font/google";
import { I18nextProvider } from "react-i18next";
import i18n from "./translate/i18n";
import { useEffect } from "react";
import Navbar from "./common/navbar/Navbar";
import Switcher from "./common/swich/Switcher";
import { Footer } from "./common/footer/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
});

export default function RootLayout({ children }) {
  useEffect(() => {
    const userLanguage = navigator.language;
    i18n.changeLanguage(userLanguage);
  }, []);

  return (
    <html lang="en">
      <body
        className={`${poppins.variable} font-poppins text-base text-black dark:text-white dark:bg-slate-900 `}
      >
        <link
          rel="stylesheet"
          type="text/css"
          charset="UTF-8"
          href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.css"
        />
        <link
          rel="stylesheet"
          type="text/css"
          href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick-theme.min.css"
        />
        <I18nextProvider i18n={i18n}>
          <Navbar />
          {children}
          <Switcher />
          <Footer />
        </I18nextProvider>
      </body>
    </html>
  );
}
