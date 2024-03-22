"use client";
import "../app/assets/css/tailwind.css";
import "../app/assets/css/materialdesignicons.min.css";
import { Poppins } from "next/font/google";
import { I18nextProvider } from "react-i18next";
import i18n from "./translate/i18n";
import { useEffect } from "react";
import { Toaster } from "react-hot-toast";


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
          {children}
        </I18nextProvider>
      </body>
    </html>
  );
}
