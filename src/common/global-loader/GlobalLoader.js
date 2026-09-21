/**
 * Global boot overlay.
 *
 * Styled entirely inline, on purpose. It has to paint correctly from the very
 * first frame the browser renders — before globals.css, before Tailwind, before
 * hydration — and anything that depends on an external stylesheet is by
 * definition too late to cover the gap it exists to cover.
 *
 * It server-renders visible and is dismissed on the client once the webfonts
 * have resolved, which is the moment the page stops reflowing.
 */
import { useEffect, useState } from "react";

// Floor on how briefly it can show. Without it a warm cache produces a one-frame
// flicker, which is more jarring than no loader at all.
const MINIMUM_VISIBLE = 350;
const FADE = 400;

const OVERLAY = {
  position: "fixed",
  inset: 0,
  zIndex: 9999,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#0a0e13",
  transition: `opacity ${FADE}ms ease-out`,
};

const TRACK = {
  position: "relative",
  width: "140px",
  height: "2px",
  overflow: "hidden",
  borderRadius: "2px",
  backgroundColor: "#1d2733",
};

const BAR = {
  position: "absolute",
  top: 0,
  bottom: 0,
  width: "40%",
  borderRadius: "2px",
  backgroundColor: "#34d399",
  animation: "global-loader-sweep 1100ms ease-in-out infinite",
};

const SR_ONLY = {
  position: "absolute",
  width: "1px",
  height: "1px",
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
};

export const GlobalLoader = () => {
  const [dismissed, setDismissed] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const floor = new Promise((resolve) => setTimeout(resolve, MINIMUM_VISIBLE));
    // `document.fonts` is missing in older browsers; a resolved promise just
    // means the floor alone decides.
    const fonts = document.fonts?.ready ?? Promise.resolve();

    Promise.all([floor, fonts]).then(() => {
      if (!cancelled) setDismissed(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!dismissed) return undefined;
    // Hand-off: EngineerLanding (index.js) gates its `[data-animate]` reveal —
    // and the hero terminal's boot — behind this signal, instead of firing on
    // hydration. Before this existed, the hero's fade-up and the stats
    // Counter both started (and finished, for the Counter) while still
    // covered by this overlay.
    document.documentElement.setAttribute("data-booted", "");
    window.dispatchEvent(new Event("app:booted"));
    // Unmounted only after the fade has finished, so the overlay is never a
    // transparent sheet swallowing clicks.
    const id = setTimeout(() => setRemoved(true), FADE);
    return () => clearTimeout(id);
  }, [dismissed]);

  if (removed) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        ...OVERLAY,
        opacity: dismissed ? 0 : 1,
        pointerEvents: dismissed ? "none" : "auto",
      }}
    >
      <style>{`@keyframes global-loader-sweep {
        0%   { transform: translateX(-110%); }
        100% { transform: translateX(360%); }
      }
      @media (prefers-reduced-motion: reduce) {
        [data-global-loader-bar] { animation: none !important; width: 100% !important; }
      }`}</style>

      <div style={TRACK}>
        <div data-global-loader-bar style={BAR} />
      </div>
      <span style={SR_ONLY}>Loading</span>
    </div>
  );
};

export default GlobalLoader;
