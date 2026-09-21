/**
 * Engineer landing — minimal char-by-char typewriter for the hero terminal.
 *
 * `react-type-animation` is in package.json but unused: it drives its own
 * internal state on every keystroke and gives no way to gate its start on the
 * `[data-animate]` reveal the rest of this landing uses (see Counter.js), so
 * the terminal boot would either start before the card is visible or fight a
 * wrapper around the library. This is ~25 lines instead.
 */

export const sleep = (ms, signal) =>
  new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }
    const id = setTimeout(resolve, ms);
    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(id);
        reject(new DOMException("Aborted", "AbortError"));
      },
      { once: true }
    );
  });

/**
 * Types `text` into `onUpdate`, called with the string typed so far after
 * every character. Resolves with the full text, or rejects with AbortError if
 * `signal` fires mid-type (component unmount, boot cancelled, etc.) — callers
 * that don't care about cancellation can just omit `signal`.
 */
export const typeText = async (
  text,
  onUpdate,
  { speed = 42, jitter = 26, signal } = {}
) => {
  let shown = "";
  for (const char of text) {
    if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
    shown += char;
    onUpdate(shown);
    // eslint-disable-next-line no-await-in-loop
    await sleep(speed + Math.random() * jitter, signal);
  }
  return shown;
};
