/**
 * Engineer landing — binary field that only exists while the page is moving.
 *
 * Scattered 0s and 1s behind the content, faded in on scroll and back out once
 * it stops. It sits on the same layer as the blueprint grid, under everything
 * readable.
 *
 * The whole thing runs during scrolling, which is precisely when jank shows, so
 * the budget is spent carefully: the scroll listener is passive and does no
 * layout reading and no per-event state writes, the reveal is pure opacity and
 * transform (compositor work, never layout), and the flicker runs off its own
 * interval rather than off scroll events — so a fast flick costs exactly the
 * same as a slow one.
 */
import { useEffect, useRef, useState } from "react";

const DIGIT_COUNT = 56;
// Quiet time before the field fades back out.
const IDLE_DELAY = 420;
const FLIP_INTERVAL = 160;
const FLIPS_PER_TICK = 6;
// Spread of the per-digit entrance stagger. Fading every digit on the same
// frame reads as one sheet switching on; staggering makes it wash in.
const STAGGER = 340;
const FADE_IN = 520;
const FADE_OUT = 900;

const makeField = () =>
  Array.from({ length: DIGIT_COUNT }, () => ({
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: 10 + Math.round(Math.random() * 4),
    // Varying per digit is what keeps it reading as depth rather than as a
    // flat sheet of text.
    opacity: 0.12 + Math.random() * 0.24,
    char: Math.random() < 0.5 ? "0" : "1",
    delay: Math.round(Math.random() * STAGGER),
    // Bumped on every flip. It rides in the React key, and remounting the span
    // is what replays the CSS spark from frame zero — restarting an animation
    // on a live element is otherwise surprisingly awkward.
    spark: 0,
  }));

export const BinaryField = () => {
  const [digits, setDigits] = useState([]);
  const [scrolling, setScrolling] = useState(false);
  const activeRef = useRef(false);

  useEffect(() => {
    // Random placement cannot happen during render: the server would pick one
    // layout and the client another, and React would throw a hydration
    // mismatch. Building the field after mount also means it costs nothing on
    // the server and nothing for a visitor who never scrolls.
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    setDigits(makeField());

    let idle = null;
    const onScroll = () => {
      // Guarded so a scroll gesture writes state once, not on all ~60 events
      // per second it fires.
      if (!activeRef.current) {
        activeRef.current = true;
        setScrolling(true);
      }
      clearTimeout(idle);
      idle = setTimeout(() => {
        activeRef.current = false;
        setScrolling(false);
      }, IDLE_DELAY);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!scrolling || !digits.length) return undefined;

    const id = setInterval(() => {
      setDigits((previous) => {
        const next = previous.slice();
        for (let i = 0; i < FLIPS_PER_TICK; i += 1) {
          const at = Math.floor(Math.random() * next.length);
          next[at] = {
            ...next[at],
            char: next[at].char === "0" ? "1" : "0",
            spark: next[at].spark + 1,
          };
        }
        return next;
      });
    }, FLIP_INTERVAL);

    return () => clearInterval(id);
  }, [scrolling, digits.length]);

  if (!digits.length) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden font-jmono text-emerald-400"
    >
      {digits.map((digit, index) => (
        <span
          // The spark counter in the key is the trigger: a flipped digit is a
          // new element, so its CSS animation runs again from the start.
          key={`${index}-${digit.spark}`}
          className="binary-digit absolute transition-opacity ease-out"
          style={{
            left: `${digit.left}%`,
            top: `${digit.top}%`,
            fontSize: `${digit.size}px`,
            // Each digit owns its own fade. In faster than out, so the field
            // answers the gesture at once but cools down slowly.
            opacity: scrolling ? digit.opacity : 0,
            transitionDelay: `${digit.delay}ms`,
            transitionDuration: `${scrolling ? FADE_IN : FADE_OUT}ms`,
          }}
        >
          {digit.char}
        </span>
      ))}
    </div>
  );
};

export default BinaryField;
