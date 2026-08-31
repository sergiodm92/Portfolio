/**
 * Engineer landing — modal shell for viewing content full size.
 *
 * Deliberately content-agnostic: it owns the overlay, the escape hatches and
 * the focus contract, and renders whatever it is given as children. That is
 * what lets the project gallery reuse `ImageCarousel` inside it instead of
 * growing a second slideshow implementation — and it keeps this file from
 * importing Carousel.js, which imports this one.
 */
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "react-feather";

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const Lightbox = ({ label, closeLabel, onClose, children }) => {
  // Portals need a DOM to target, so the first render on the server (and the
  // hydration render) has to produce nothing.
  const [mounted, setMounted] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return undefined;

    const dialog = dialogRef.current;
    const previouslyFocused = document.activeElement;
    dialog?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialog) return;

      // Minimal focus trap: without it Tab walks out into the page behind the
      // overlay, which is still there and still scrollable by a screen reader.
      const focusables = dialog.querySelectorAll(FOCUSABLE);
      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [mounted, onClose]);

  if (!mounted) return null;

  return createPortal(
    <div
      // `mousedown` rather than `click`: a drag that starts on the image and
      // ends out here must not be read as a click on the backdrop.
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0a0e13]/95 p-4 backdrop-blur-sm sm:p-8"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className="relative w-full max-w-5xl focus:outline-none"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute -top-11 right-0 rounded-full border border-[#1d2733] bg-[#0e141b] p-2 text-[#8b98a5] transition-colors hover:border-emerald-400/50 hover:text-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
        >
          <X size={18} aria-hidden="true" />
        </button>

        {children}
      </div>
    </div>,
    document.body
  );
};

export default Lightbox;
