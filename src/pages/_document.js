import { Html, Head, Main, NextScript } from "next/document";
import { ACTIVE_LANDING } from "@/config/landing.config";

// Landings that are dark whatever the OS says. For these the root canvas has to
// be dark in the document itself: globals.css paints `body` a light grey until
// `prefers-color-scheme: dark` says otherwise, and an external stylesheet is
// parsed *after* the first paint anyway — which is the white flash.
const DARK_FIRST = new Set(["engineer"]);

export default function Document() {
  const dark = DARK_FIRST.has(ACTIVE_LANDING);
  // `color-scheme` is what stops the browser painting its own white canvas
  // before a single rule of ours has been read.
  const canvas = dark
    ? { backgroundColor: "#0a0e13", colorScheme: "dark" }
    : undefined;

  return (
    <Html lang="en" style={canvas}>
      <Head>
        {dark && <meta name="theme-color" content="#0a0e13" />}
      </Head>
      <body style={canvas}>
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
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
