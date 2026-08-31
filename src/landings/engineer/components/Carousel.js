/**
 * Engineer landing — scroll-snap carousel primitives.
 *
 * Both primitives are built on native CSS scroll-snap instead of a carousel
 * library: touch momentum, keyboard scrolling and reduced-motion all come for
 * free from the platform, and no extra JS ships to the client. `useSnapTrack`
 * adds the four things the platform does not give us — the active index as
 * React state, a slide transition with a duration we control, press-and-drag
 * for the mouse, and an endless loop.
 *
 *   ImageCarousel — a slideshow of screenshots, optionally openable full size.
 *   CardCarousel  — a horizontal shelf on mobile that becomes a grid on md+.
 */
import { Children, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2 } from "react-feather";
import { Lightbox } from "./Lightbox";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// Slide transition. The browser's own `behavior: "smooth"` is tuned for jumping
// around a document and lands a short hop almost instantly, which is why a
// slide change reads as a cut. Driving it ourselves is the only way to pick a
// duration and a curve.
const SLIDE_DURATION = 480;
const easeOutCubic = (progress) => 1 - (1 - progress) ** 3;

// Slop before a press counts as a drag rather than a click.
const DRAG_THRESHOLD = 5;
// Quiet time after the last scroll event before a looping track re-centres.
// Long enough to sit out touch momentum, short enough to be invisible.
const LOOP_IDLE = 120;

/** Scroll offset that puts child `index` at `align` inside the track. */
const offsetFor = (track, index, align) => {
  const child = track.children[index];
  if (!child) return null;

  // `scroll-padding-left` is what keeps a CardCarousel slide inside the section
  // gutter rather than flush against the viewport edge.
  const padding = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
  const left =
    align === "center"
      ? child.offsetLeft - (track.clientWidth - child.offsetWidth) / 2
      : child.offsetLeft - padding;

  return Math.max(0, Math.min(left, track.scrollWidth - track.clientWidth));
};

/** Index of the child sitting closest to the middle of the scrollport. */
const nearestIndexOf = (track) => {
  const centre = track.scrollLeft + track.clientWidth / 2;
  let best = 0;
  let bestDistance = Infinity;
  Array.from(track.children).forEach((child, index) => {
    const distance = Math.abs(child.offsetLeft + child.offsetWidth / 2 - centre);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = index;
    }
  });
  return best;
};

/**
 * Owns a scroll-snap track: its active index, its transition, mouse dragging
 * and — when `loop` is set — an endless carousel.
 *
 * Everything here shares one rule: CSS snapping and scripted scrolling cannot
 * both be live at once. Under `snap-mandatory` the browser re-snaps `scrollLeft`
 * after every assignment, so an animation would be quantised to a hard cut and a
 * drag would refuse to follow the cursor. Snapping is therefore suspended for
 * the length of any scripted movement and restored the moment it lands, which is
 * when the track is sitting on a snap point anyway.
 *
 * `active` is resolved by widest visible slice rather than by scroll offset, so
 * it stays correct for both `snap-start` shelves and `snap-center` slideshows.
 * `overflowing` is false once the track stops scrolling (md+ grid mode), which
 * is what hides the controls on desktop.
 */
const useSnapTrack = (count, { align = "start", drag = false, loop = false } = {}) => {
  const trackRef = useRef(null);
  const frameRef = useRef(null);
  const draggingRef = useRef(false);
  const [active, setActive] = useState(0);
  const [overflowing, setOverflowing] = useState(false);

  /**
   * Tailwind runs with `important: true` (tailwind.config.js), so `.snap-x`
   * ships as `scroll-snap-type: … !important`. An important author declaration
   * outranks a *normal* inline one, and `element.style.x = …` is normal — so the
   * obvious `track.style.scrollSnapType = "none"` is a silent no-op and every
   * scripted scroll gets re-snapped mid-flight. The suspension has to be
   * important too.
   */
  const suspendSnap = useCallback(() => {
    trackRef.current?.style.setProperty("scroll-snap-type", "none", "important");
  }, []);

  const restoreSnap = useCallback(() => {
    trackRef.current?.style.removeProperty("scroll-snap-type");
  }, []);

  const sync = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    setOverflowing(track.scrollWidth - track.clientWidth > 4);

    const items = track.children;
    if (!items.length) return;

    const viewLeft = track.scrollLeft;
    const viewRight = viewLeft + track.clientWidth;

    let bestIndex = 0;
    let bestVisible = -1;
    for (let i = 0; i < items.length; i += 1) {
      const left = items[i].offsetLeft;
      const right = left + items[i].offsetWidth;
      const visible = Math.min(right, viewRight) - Math.max(left, viewLeft);
      if (visible > bestVisible + 1) {
        bestVisible = visible;
        bestIndex = i;
      }
    }
    setActive(bestIndex);
  }, []);

  /**
   * The loop itself. The track renders a clone of the last slide before the
   * first and a clone of the first after the last, so scrolling off either end
   * shows the correct image rather than a wall. Once the track comes to rest on
   * a clone we teleport to the real slide it duplicates — same pixels on screen,
   * different scroll offset, so the seam is invisible and the next swipe in the
   * same direction has somewhere to go.
   */
  const normalizeLoop = useCallback(() => {
    const track = trackRef.current;
    // Never mid-transition and never mid-drag: teleporting under either would
    // be the one moment the seam becomes visible.
    if (!loop || !track || frameRef.current !== null || draggingRef.current) return;

    const last = track.children.length - 1;
    if (last < 2) return;

    const index = nearestIndexOf(track);
    const twin = index === 0 ? last - 1 : index === last ? 1 : null;
    if (twin === null) return;

    const to = offsetFor(track, twin, align);
    if (to === null) return;

    suspendSnap();
    track.scrollLeft = to;
    restoreSnap();
  }, [loop, align, suspendSnap, restoreSnap]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    let idle = null;
    const onScroll = () => {
      // `sync` reads offsetLeft/offsetWidth off every child, which forces a
      // synchronous layout. During the transition that read lands between our
      // own scrollLeft writes on every single frame — the classic
      // write-read-write thrash, and it costs more than the scroll it measures.
      // `goTo` commits `active` up front instead, so sitting the animation out
      // loses nothing. Drags and native momentum leave frameRef null and still
      // track the finger frame by frame.
      if (frameRef.current === null) sync();
      if (!loop) return;
      clearTimeout(idle);
      idle = setTimeout(normalizeLoop, LOOP_IDLE);
    };

    sync();
    track.addEventListener("scroll", onScroll, { passive: true });

    const observer = new ResizeObserver(sync);
    observer.observe(track);
    Array.from(track.children).forEach((child) => observer.observe(child));

    return () => {
      clearTimeout(idle);
      track.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [sync, normalizeLoop, loop, count]);

  /** Stops an in-flight transition without touching snapping. */
  const stopAnimation = useCallback(() => {
    if (frameRef.current === null) return;
    cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
  }, []);

  const goTo = useCallback(
    (index, { animate = true } = {}) => {
      const track = trackRef.current;
      if (!track) return;

      stopAnimation();

      let target = index;
      const lastSlide = track.children.length - 1;
      if (loop && lastSlide >= 2 && (target < 0 || target > lastSlide)) {
        // The press out-ran `normalizeLoop`, which only teleports once the
        // track is at rest, so `target` is past the clones. Hop to the twin
        // first: that keeps this a one-slide step instead of a dead press (the
        // offset was out of range, so nothing moved at all) or a scroll across
        // the entire track.
        const direction = target < 0 ? -1 : 1;
        normalizeLoop();
        target = nearestIndexOf(track) + direction;
      }

      const to = offsetFor(track, target, align);
      if (to === null) {
        restoreSnap();
        return;
      }

      // Committed here rather than left to the scroll listener, so the dots and
      // the counter answer the press on the same frame it happens.
      setActive(target);

      if (!animate || prefersReducedMotion()) {
        suspendSnap();
        track.scrollLeft = to;
        restoreSnap();
        normalizeLoop();
        return;
      }

      const from = track.scrollLeft;
      const distance = to - from;
      if (Math.abs(distance) < 1) {
        restoreSnap();
        return;
      }

      suspendSnap();
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min(1, (now - start) / SLIDE_DURATION);
        track.scrollLeft = from + distance * easeOutCubic(progress);

        if (progress < 1) {
          frameRef.current = requestAnimationFrame(step);
          return;
        }
        frameRef.current = null;
        restoreSnap();
        // Landing on a clone is how a wrap is *supposed* to end; hop to its twin
        // now that the animation is over.
        normalizeLoop();
      };

      frameRef.current = requestAnimationFrame(step);
    },
    [align, loop, normalizeLoop, restoreSnap, stopAnimation, suspendSnap]
  );

  useEffect(() => stopAnimation, [stopAnimation]);

  /**
   * Press-and-drag, for the mouse only.
   *
   * Touch and pen are deliberately left alone: the platform already gives them
   * momentum, rubber-banding and snapping, and intercepting those pointers only
   * makes the gesture worse. The mouse is the one input with no native
   * horizontal drag, so it is the only one synthesised here.
   */
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !drag) return undefined;

    let startX = 0;
    let startScroll = 0;
    let dragging = false;
    // Outlives the drag itself: the click fires after pointerup and has to be
    // swallowed before it reaches whatever sits under the cursor.
    let dragged = false;

    const onPointerDown = (event) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;

      // A press takes the track over from any transition still running, and
      // hands scrolling straight back to CSS. Suspending snapping here instead
      // would strand it: a press that never becomes a drag gets no pointerup on
      // the track once the cursor wanders off it, and nothing would restore it.
      if (frameRef.current !== null) {
        stopAnimation();
        restoreSnap();
      }

      startX = event.clientX;
      startScroll = track.scrollLeft;
      dragging = false;
      dragged = false;
    };

    const onPointerMove = (event) => {
      if (event.pointerType !== "mouse" || !event.buttons) return;
      const delta = event.clientX - startX;

      if (!dragging) {
        if (Math.abs(delta) < DRAG_THRESHOLD) return;
        dragging = true;
        dragged = true;
        draggingRef.current = true;
        suspendSnap();
        // Capture so the drag survives the cursor leaving the track — and so
        // pointerup is guaranteed to arrive and restore snapping.
        track.setPointerCapture(event.pointerId);
      }

      event.preventDefault();
      track.scrollLeft = startScroll - delta;
    };

    const onPointerUp = (event) => {
      if (event.pointerType !== "mouse") return;

      // A press that never became a drag never touched snapping.
      if (!dragging) return;

      dragging = false;
      draggingRef.current = false;
      if (track.hasPointerCapture(event.pointerId)) {
        track.releasePointerCapture(event.pointerId);
      }
      // Same eased transition as the arrows, so releasing a drag and pressing
      // an arrow settle identically.
      goTo(nearestIndexOf(track));
    };

    const swallowClick = (event) => {
      if (!dragged) return;
      event.preventDefault();
      event.stopPropagation();
    };

    // Without this the browser starts its own native image drag mid-gesture.
    const preventNativeDrag = (event) => event.preventDefault();

    const onWheel = () => {
      stopAnimation();
      restoreSnap();
    };

    track.addEventListener("pointerdown", onPointerDown);
    track.addEventListener("pointermove", onPointerMove);
    track.addEventListener("pointerup", onPointerUp);
    track.addEventListener("pointercancel", onPointerUp);
    track.addEventListener("click", swallowClick, true);
    track.addEventListener("dragstart", preventNativeDrag);
    track.addEventListener("wheel", onWheel, { passive: true });

    return () => {
      draggingRef.current = false;
      track.removeEventListener("pointerdown", onPointerDown);
      track.removeEventListener("pointermove", onPointerMove);
      track.removeEventListener("pointerup", onPointerUp);
      track.removeEventListener("pointercancel", onPointerUp);
      track.removeEventListener("click", swallowClick, true);
      track.removeEventListener("dragstart", preventNativeDrag);
      track.removeEventListener("wheel", onWheel);
    };
  }, [drag, goTo, restoreSnap, stopAnimation, suspendSnap]);

  return { trackRef, active, overflowing, goTo };
};

const DOTS_LIMIT = 8;

const ARROW_CLASSES =
  "absolute top-1/2 z-10 -translate-y-1/2 rounded-full border border-[#1d2733] bg-[#0a0e13]/80 p-1.5 text-[#e6edf3] backdrop-blur-sm transition-colors hover:border-emerald-400/50 hover:text-emerald-400 disabled:pointer-events-none disabled:opacity-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400";

/**
 * The dot itself is only 6px tall, which is far too small to hit on a phone —
 * where these are the primary control. The button is therefore a 24px-tall
 * transparent target and the visible bar is a span inside it.
 */
const Dots = ({ count, active, onSelect, label, className = "", inset = false }) => (
  <div
    className={`flex items-center justify-center gap-0.5 ${
      inset
        ? "mx-auto w-fit rounded-full border border-[#1d2733] bg-[#0a0e13]/80 px-1.5 backdrop-blur-sm"
        : ""
    } ${className}`}
  >
    {Array.from({ length: count }, (_, index) => (
      <button
        key={index}
        type="button"
        aria-label={`${label} ${index + 1}`}
        aria-current={index === active}
        onClick={() => onSelect(index)}
        className="group/dot flex h-6 items-center justify-center px-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
      >
        <span
          className={`h-1.5 rounded-full transition-all duration-300 ${
            index === active
              ? "w-5 bg-emerald-400"
              : "w-1.5 bg-[#5c6873] group-hover/dot:bg-[#8b98a5]"
          }`}
        />
      </button>
    ))}
  </div>
);

/**
 * Slideshow of project screenshots.
 *
 * Multi-image galleries are endless: the track renders `[last, …images, first]`
 * and `useSnapTrack` teleports off the clones once the scroll settles, so there
 * is no first slide and no last slide — the arrows never disable and a swipe
 * never hits a wall.
 *
 * `zoomable` turns every slide into a button that reopens this same component
 * inside a Lightbox — same drag, same loop, same transition, just a bigger box
 * and `object-contain` so nothing is cropped.
 */
export const ImageCarousel = ({
  images,
  alt,
  sizes = "100vw",
  labels = {},
  className = "",
  imageClassName = "",
  fit = "cover",
  startIndex = 0,
  zoomable = false,
}) => {
  const total = images.length;
  const isMulti = total > 1;
  const loop = isMulti;

  // The clones are what make the loop seamless; see `normalizeLoop`.
  const slides = loop ? [images[total - 1], ...images, images[0]] : images;
  const toReal = (index) => (loop ? (((index - 1) % total) + total) % total : index);
  const toSlide = (real) => (loop ? real + 1 : real);

  const { trackRef, active, goTo } = useSnapTrack(slides.length, {
    align: "center",
    drag: true,
    loop,
  });
  const [zoomed, setZoomed] = useState(null);

  const realActive = toReal(active);
  const fitClasses = fit === "contain" ? "object-contain" : "object-cover object-top";

  // A looping track opens at scrollLeft 0, which is the *clone* of the last
  // slide — so this is not an optimisation, it is what puts the gallery on its
  // real first image. Jumping must not animate: there is nothing to move from.
  useEffect(() => {
    goTo(toSlide(startIndex), { animate: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startIndex, loop, goTo]);

  return (
    <div className={`relative ${className}`}>
      <div
        ref={trackRef}
        role={isMulti ? "group" : undefined}
        aria-roledescription={isMulti ? "carousel" : undefined}
        aria-label={isMulti ? labels.gallery : undefined}
        tabIndex={isMulti ? 0 : undefined}
        className={`no-scrollbar relative flex h-full w-full overscroll-x-contain ${
          isMulti
            ? "cursor-grab snap-x snap-mandatory overflow-x-auto active:cursor-grabbing"
            : "overflow-hidden"
        }`}
      >
        {slides.map((image, index) => {
          const isClone = loop && (index === 0 || index === slides.length - 1);
          const hidden = isClone || (isMulti && index !== active);
          const picture = (
            <Image
              src={image.src}
              alt={image.alt || alt}
              fill
              sizes={sizes}
              // Every slide is lazy by default and its neighbours are fully
              // clipped by the track, so slide N+1 only starts downloading once
              // it is already sliding into view — arriving as an empty box that
              // pops. Keeping the immediate neighbours eager means the next
              // image is decoded before the transition needs it.
              loading={Math.abs(index - active) <= 1 ? "eager" : "lazy"}
              className={`${fitClasses} ${imageClassName}`}
            />
          );

          return (
            <div
              key={`${image.src}-${index}`}
              className="relative h-full w-full shrink-0 snap-center overflow-hidden"
              aria-hidden={hidden ? "true" : undefined}
            >
              {zoomable ? (
                <button
                  type="button"
                  onClick={() => setZoomed(toReal(index))}
                  aria-label={labels.expand}
                  // Clones and offscreen slides are already `aria-hidden`;
                  // leaving their buttons tabbable would strand keyboard focus
                  // inside hidden content.
                  tabIndex={hidden ? -1 : 0}
                  className={`group/zoom absolute inset-0 h-full w-full ${
                    isMulti ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"
                  } focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-400`}
                >
                  {picture}
                  <span
                    aria-hidden="true"
                    className="absolute left-2 top-2 rounded border border-[#1d2733] bg-[#0a0e13]/80 p-1 text-[#8b98a5] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/zoom:opacity-100"
                  >
                    <Maximize2 size={12} />
                  </span>
                </button>
              ) : (
                picture
              )}
            </div>
          );
        })}
      </div>

      {isMulti && (
        <>
          <button
            type="button"
            aria-label={labels.previous}
            onClick={() => goTo(active - 1)}
            className={`${ARROW_CLASSES} left-2`}
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={labels.next}
            onClick={() => goTo(active + 1)}
            className={`${ARROW_CLASSES} right-2`}
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>

          <span className="pointer-events-none absolute right-2 top-2 rounded border border-[#1d2733] bg-[#0a0e13]/80 px-1.5 py-0.5 font-jmono text-[10px] text-[#8b98a5] backdrop-blur-sm">
            {String(realActive + 1).padStart(2, "0")}/
            {String(total).padStart(2, "0")}
          </span>

          <Dots
            count={total}
            active={realActive}
            onSelect={(real) => goTo(toSlide(real))}
            label={labels.goTo}
            inset
            className="absolute inset-x-0 bottom-2"
          />
        </>
      )}

      {zoomable && zoomed !== null && (
        <Lightbox
          label={labels.gallery}
          closeLabel={labels.close}
          onClose={() => setZoomed(null)}
        >
          <ImageCarousel
            images={images}
            alt={alt}
            labels={labels}
            startIndex={zoomed}
            fit="contain"
            sizes="(max-width: 1024px) 92vw, 1024px"
            className="h-[60vh] overflow-hidden rounded-lg border border-[#1d2733] bg-[#0e141b] sm:h-[70vh] lg:h-[75vh]"
          />
        </Lightbox>
      )}
    </div>
  );
};

/**
 * Horizontal card shelf on mobile, plain grid from `md` up.
 *
 * The same DOM serves both: the track is a snapping flex row until `md`, where
 * the `.carousel-track` rule in globals.css flips it to a grid, `gridClassName`
 * supplies the column count, and the scroll controls disappear.
 * Negative margins let the shelf bleed to the viewport edge inside `Section`'s
 * `px-6` gutter, which is what makes the peeking next card readable as "swipe".
 */
export const CardCarousel = ({
  children,
  gridClassName = "md:grid-cols-2",
  gapClassName = "gap-4",
  itemWidthClassName = "w-[85%] sm:w-[60%]",
  as: Track = "div",
  itemAs: Item = "div",
  controls = "auto",
  label,
  labels = {},
  className = "",
}) => {
  const items = Children.toArray(children);
  const { trackRef, active, overflowing, goTo } = useSnapTrack(items.length, {
    align: "start",
  });

  // Past a handful of slides a dot row stops being scannable, so long shelves
  // fall back to a position counter.
  const showControls = controls !== "none" && overflowing && items.length > 1;
  const showDots = showControls && items.length <= DOTS_LIMIT;

  return (
    <div className={className}>
      <Track
        ref={trackRef}
        role={controls === "none" ? undefined : "group"}
        aria-roledescription={controls === "none" ? undefined : "carousel"}
        aria-label={label}
        className={`carousel-track no-scrollbar relative -mx-6 flex list-none snap-x snap-mandatory items-stretch overflow-x-auto overscroll-x-contain scroll-px-6 px-6 pb-2 md:mx-0 md:snap-none md:overflow-x-visible md:scroll-px-0 md:pb-0 ${gapClassName} ${gridClassName}`}
      >
        {items.map((child, index) => (
          <Item
            key={index}
            className={`shrink-0 snap-start md:w-auto md:shrink ${itemWidthClassName}`}
          >
            {child}
          </Item>
        ))}
      </Track>

      {showDots && (
        <Dots
          count={items.length}
          active={active}
          onSelect={goTo}
          label={labels.goTo}
          className="mt-5 md:hidden"
        />
      )}

      {showControls && !showDots && (
        <p
          aria-live="polite"
          className="mt-5 text-center font-jmono text-[11px] tracking-widest text-[#5c6873] md:hidden"
        >
          {String(active + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")}
        </p>
      )}
    </div>
  );
};
