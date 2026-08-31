/**
 * Engineer landing — number that counts up to its value.
 *
 * Timed off the landing's existing reveal rather than off its own viewport
 * check. Everything with `data-animate` starts at `opacity: 0` and only fades
 * in once `useScrollAnimation` adds `is-visible`, and that hook is gated behind
 * the three-second loader — so a counter with its own IntersectionObserver
 * would run and finish while the strip was still invisible. Watching for the
 * class instead means the count and the fade start on the same frame.
 */
import { useEffect, useRef, useState } from "react";

const COUNT_DURATION = 3000;
const easeOutCubic = (progress) => 1 - (1 - progress) ** 3;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * @param {number} value  the number to land on
 * @param {string} suffix rendered immediately after it, e.g. "+"
 */
export const Counter = ({ value, suffix = "", className = "" }) => {
  // Starts settled, not at zero: this is the value that server-renders and the
  // value a client with no JS keeps. The count resets it only once it actually
  // begins — behind the reveal's own opacity, so the reset is never seen.
  const [display, setDisplay] = useState(value);
  const ref = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const run = () => {
      if (prefersReducedMotion()) {
        setDisplay(value);
        return;
      }
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min(1, (now - start) / COUNT_DURATION);
        setDisplay(Math.round(easeOutCubic(progress) * value));
        if (progress < 1) frameRef.current = requestAnimationFrame(step);
      };
      setDisplay(0);
      frameRef.current = requestAnimationFrame(step);
    };

    const reveal = element.closest("[data-animate]");
    if (!reveal) {
      run();
      return () => cancelAnimationFrame(frameRef.current);
    }
    if (reveal.classList.contains("is-visible")) {
      run();
      return () => cancelAnimationFrame(frameRef.current);
    }

    const observer = new MutationObserver(() => {
      if (!reveal.classList.contains("is-visible")) return;
      observer.disconnect();
      run();
    });
    observer.observe(reveal, { attributes: true, attributeFilter: ["class"] });

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameRef.current);
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      <span
        // A number rewriting itself 60 times a second is noise to a screen
        // reader, so the live one is decorative and the final value is what
        // gets announced.
        aria-hidden="true"
        className="inline-block tabular-nums"
        // Digits are equal-width under `tabular-nums`, but the digit *count*
        // still grows (0 -> 20), which would shove the label sideways mid-count.
        // Reserving the final width up front keeps the strip still.
        style={{ minWidth: `${String(value).length + suffix.length}ch` }}
      >
        {display}
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </span>
  );
};

export default Counter;
