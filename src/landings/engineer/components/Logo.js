/**
 * Engineer landing — "DS" monogram mark.
 *
 * Built from the same tokens as the rest of the landing (primitives.js):
 * `#0e141b` surface on a `#1d2733` hairline border, with the S carrying the
 * emerald accent. The D is drawn in `currentColor` so the mark picks up its
 * container's text colour — that is what makes it turn emerald along with the
 * wordmark on nav hover.
 *
 * Geometry is tuned to stay legible down to 16px (favicon size): monoline
 * strokes at a constant 3/48 weight, and a full stroke-width of clear space
 * between the two letters.
 */

// Kept in sync with public/logo.svg, which is the standalone/favicon copy.
const D_PATH = "M9 15h5.5a9 9 0 0 1 0 18H9z";
const S_PATH =
  "M38 18.7c0-2.3-2.4-3.7-5.2-3.7-2.9 0-5.3 1.5-5.3 3.9 0 2.6 2.4 3.4 5.3 4.1 2.9.7 5.4 1.5 5.4 4.2 0 2.5-2.4 3.8-5.4 3.8-2.9 0-5.3-1.4-5.3-3.6";

/**
 * @param {number} size    rendered edge length in px
 * @param {string} [title] set only when the mark stands alone; paired with a
 *                         wordmark it stays decorative and is hidden from AT
 */
export const Logo = ({ size = 32, title, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    className={className}
    role={title ? "img" : undefined}
    aria-hidden={title ? undefined : "true"}
    focusable="false"
  >
    {title && <title>{title}</title>}
    <rect
      x="1.5"
      y="1.5"
      width="45"
      height="45"
      rx="10"
      fill="#0e141b"
      stroke="#1d2733"
      strokeWidth="2"
    />
    <path
      d={D_PATH}
      stroke="currentColor"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path d={S_PATH} stroke="#34d399" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export default Logo;
