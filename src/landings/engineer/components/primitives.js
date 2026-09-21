/**
 * Engineer landing — shared design primitives.
 *
 * Design tokens (use these exact values everywhere in this landing):
 *   page bg      #0a0e13
 *   surface      #0e141b
 *   raised       #121a23
 *   border       #1d2733
 *   text         #e6edf3
 *   muted        #8b98a5
 *   faint        #5c6873
 *   accent       emerald-400 (#34d399)
 *
 * Typography: font-archivo (display/body) · font-jmono (labels, code, meta)
 * Radius rhythm: rounded-md/lg for surfaces & buttons · rounded-full for pills
 *               · bare `rounded` (4px) reserved for small chips/badges
 */
import Link from "next/link";

export const MonoLabel = ({ children, className = "" }) => (
  <span
    className={`font-jmono text-xs uppercase tracking-[0.25em] text-emerald-400 ${className}`}
  >
    {children}
  </span>
);

export const Section = ({ id, children, className = "" }) => (
  // tabIndex={-1}: not in the normal Tab order (sequential navigation is
  // untouched), but a valid target for .focus() — the hero terminal's `cd`
  // command uses this so a keyboard/screen-reader user who "navigates"
  // somewhere actually lands there, not just watches the viewport scroll.
  <section
    id={id}
    tabIndex={-1}
    // Plain `focus:` (not `focus-visible:`): this target is only ever
    // reached programmatically, never by Tab order, so there's no "was it a
    // mouse click" heuristic to defer to — it should always be visible when
    // it lands.
    className={`relative py-20 md:py-28 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-emerald-400 ${className}`}
  >
    <div className="mx-auto w-full max-w-6xl px-6">{children}</div>
  </section>
);

export const SectionHeading = ({ index, label, title, subtitle, meta }) => (
  <header data-animate="fade-up" className="mb-12 md:mb-16">
    <div className="flex items-center gap-3 mb-4">
      <span className="font-jmono text-sm text-[#5c6873]">{index}</span>
      <span className="h-px w-10 bg-[#1d2733]" aria-hidden="true" />
      <MonoLabel>{label}</MonoLabel>
    </div>
    <h2 className="font-archivo text-3xl md:text-4xl font-bold tracking-tight text-[#e6edf3]">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#8b98a5]">
        {subtitle}
      </p>
    )}
    {meta && <div className="mt-5">{meta}</div>}
  </header>
);

export const Card = ({ children, className = "", as: Tag = "div", ...rest }) => (
  <Tag
    className={`rounded-lg border border-[#1d2733] bg-[#0e141b] transition-colors duration-300 hover:border-emerald-400/40 ${className}`}
    {...rest}
  >
    {children}
  </Tag>
);

const BUTTON_BASE =
  "inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 font-jmono text-sm transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400";

const BUTTON_VARIANTS = {
  solid: "bg-emerald-400 font-semibold text-[#0a0e13] hover:bg-emerald-300",
  ghost:
    "border border-[#1d2733] text-[#e6edf3] hover:border-emerald-400/50 hover:text-emerald-400",
};

export const Button = ({
  variant = "solid",
  className = "",
  children,
  ...props
}) => (
  <button
    className={`${BUTTON_BASE} ${BUTTON_VARIANTS[variant]} ${className}`}
    {...props}
  >
    {children}
  </button>
);

export const ButtonLink = ({
  href,
  variant = "solid",
  external = false,
  className = "",
  children,
  ...props
}) => {
  const classes = `${BUTTON_BASE} ${BUTTON_VARIANTS[variant]} ${className}`;
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
};

export const StatusDot = ({ className = "" }) => (
  <span className={`relative flex h-2 w-2 ${className}`} aria-hidden="true">
    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
  </span>
);
