/**
 * Engineer landing — the hero's terminal, live.
 *
 * Server-renders the same four command/output pairs the card has always
 * shown (so no-JS, crawlers and first paint are unchanged — same trick as
 * Counter.js starting settled, not at zero). Once the card's own
 * `[data-animate]` reveal lands, it clears and retypes that transcript
 * character by character, then leaves a real prompt: `help`, `ls`, `cd`,
 * `cat stack`, `git log`, `open github|linkedin`, `curl resume`, `lang`,
 * `clear`, `exit` — every one of them reading data the rest of the page
 * already has. Nothing here fabricates a claim the site can't back up.
 */
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { StatusDot } from "./primitives";
import { typeText, sleep } from "./typewriter";
import { COMMANDS, findCommand } from "./terminal-commands";

const MAX_LINES = 60;
const AFTER_CMD_DELAY = 110;
const AFTER_OUTPUT_DELAY = 190;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const TONE_CLASS = {
  text: "text-[#e6edf3]",
  muted: "text-[#8b98a5]",
  accent: "text-emerald-400",
};

// The four lines the card has always shown, as data rather than markup, so
// both the SSR/settled state and the retype boot can build from the same
// source. Kept intentionally separate from terminal-commands.js: those are
// user-invoked commands with a ctx/args contract, this is the fixed opening
// scene — cross-wiring them would trade four lines of duplication for a
// harder-to-follow dependency between "the boot" and "the registry".
const bootTranscript = (t, years) => [
  { kind: "cmd", text: "whoami" },
  { kind: "out", tone: "text", text: "sergio.david" },
  { kind: "cmd", text: "role" },
  { kind: "out", tone: "muted", text: t("Engineer.hero.terminalRole") },
  { kind: "cmd", text: "uptime --career" },
  { kind: "out", tone: "accent", text: t("Engineer.hero.terminalUptime", { years }) },
  { kind: "cmd", text: "status" },
  { kind: "status" },
];

let idCounter = 0;
const nextId = () => {
  idCounter += 1;
  return idCounter;
};

export default function Terminal({ years }) {
  const { t, i18n } = useTranslation();
  const [lines, setLines] = useState(() =>
    bootTranscript(t, years).map((line) => ({ ...line, id: nextId() }))
  );
  const [typingLine, setTypingLine] = useState(null);
  const [booting, setBooting] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [activelyTyping, setActivelyTyping] = useState(false);
  const typingIdleRef = useRef(null);

  // Single ref: the scrollable log body is also the element whose closest
  // `[data-animate]` ancestor gates the boot, so root and body are the same
  // node — no reason for two refs pointing at one thing.
  const rootRef = useRef(null);
  const inputRef = useRef(null);
  const aliveRef = useRef(true);
  const historyRef = useRef([]);
  const historyIndexRef = useRef(-1);

  // The boot effect below only ever runs once (empty deps — it is wired to a
  // one-shot MutationObserver, not to renders), so it closes over whatever
  // `t`/`i18n`/`years` were current at mount. Reading through refs instead
  // keeps it honest if the visitor's language flips before boot fires.
  const tRef = useRef(t);
  tRef.current = t;
  const i18nRef = useRef(i18n);
  i18nRef.current = i18n;
  const yearsRef = useRef(years);
  yearsRef.current = years;

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
      clearTimeout(typingIdleRef.current);
    };
  }, []);

  const scrollToBottom = () => {
    const el = rootRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  };

  const pushLine = (line) => {
    if (!aliveRef.current) return;
    setLines((prev) => {
      const next = [...prev, { ...line, id: nextId() }];
      return next.length > MAX_LINES ? next.slice(next.length - MAX_LINES) : next;
    });
    requestAnimationFrame(scrollToBottom);
  };

  const print = (text, tone = "muted") => pushLine({ kind: "out", tone, text });

  const scrollTo = (target) => {
    const behavior = prefersReducedMotion() ? "auto" : "smooth";
    if (target === null) {
      // Matches the footer's existing "back to top" button: scroll only, no
      // focus move — there is no single established landing target for
      // "top", the way there is for a specific section.
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const el =
      target === "__footer__" ? document.querySelector("footer") : document.getElementById(target);
    if (!el) return;
    el.scrollIntoView({ behavior, block: "start" });
    // scrollIntoView only moves the viewport. Every section (and the footer)
    // carries tabIndex={-1} precisely so a keyboard or screen-reader user who
    // "cd"s somewhere actually lands there too, instead of staying put, focus
    // wise, back in the terminal while the page scrolls under them.
    el.focus?.({ preventScroll: true });
  };

  const clear = () => aliveRef.current && setLines([]);

  // ---- Boot: retype the transcript once the card's reveal lands ----------
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;

    const controller = new AbortController();
    const { signal } = controller;

    const runBoot = async () => {
      if (!aliveRef.current) return;
      if (prefersReducedMotion()) {
        // Still rebuild from the *current* translator: `lines`' initial value
        // was captured at hydration, always in English (i18n always boots
        // "en" — index.js only applies a stored "es" preference in a later
        // effect). Skipping this would leave role/uptime frozen in English
        // under a Spanish page for any reduced-motion visitor who prefers es.
        setLines(
          bootTranscript(tRef.current, yearsRef.current).map((line) => ({
            ...line,
            id: nextId(),
          }))
        );
        setInteractive(true);
        return;
      }

      setLines([]);
      setBooting(true);

      const seq = bootTranscript(tRef.current, yearsRef.current);
      for (const item of seq) {
        if (signal.aborted || !aliveRef.current) return;
        if (item.kind === "cmd") {
          setTypingLine("");
          try {
            // eslint-disable-next-line no-await-in-loop
            await typeText(item.text, setTypingLine, { signal });
          } catch {
            return;
          }
          if (!aliveRef.current) return;
          setTypingLine(null);
          pushLine({ kind: "cmd", text: item.text });
          // eslint-disable-next-line no-await-in-loop
          await sleep(AFTER_CMD_DELAY, signal).catch(() => {});
        } else {
          pushLine(item);
          // eslint-disable-next-line no-await-in-loop
          await sleep(AFTER_OUTPUT_DELAY, signal).catch(() => {});
        }
      }

      if (!aliveRef.current || signal.aborted) return;
      setBooting(false);
      setInteractive(true);
    };

    const reveal = el.closest("[data-animate]");
    let observer;
    if (!reveal || reveal.classList.contains("is-visible")) {
      runBoot();
    } else {
      observer = new MutationObserver(() => {
        if (!reveal.classList.contains("is-visible")) return;
        observer.disconnect();
        runBoot();
      });
      observer.observe(reveal, { attributes: true, attributeFilter: ["class"] });
    }

    return () => {
      controller.abort();
      observer?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(scrollToBottom, [lines, typingLine]);

  // ---- Command execution ---------------------------------------------------
  const resumeHref = i18n.language === "es" ? "/pdfs/cv.pdf" : "/pdfs/cvenglish.pdf";

  const handleResult = (result) => {
    if (result == null) return;
    const items = Array.isArray(result) ? result : [result];
    items.forEach((item) => {
      if (item && typeof item === "object" && item.kind) {
        pushLine(item);
      } else {
        pushLine({ kind: "out", tone: "muted", text: String(item) });
      }
    });
  };

  const runLine = async (raw) => {
    pushLine({ kind: "cmd", text: raw });

    const trimmed = raw.trim();
    if (!trimmed) return;

    historyRef.current = [
      ...historyRef.current.filter((h) => h !== trimmed),
      trimmed,
    ].slice(-50);
    historyIndexRef.current = -1;

    const [rawName, ...rawArgs] = trimmed.split(/\s+/);
    const name = rawName.toLowerCase();
    const args = rawArgs.map((a) => a.toLowerCase());

    const cmd = findCommand(name);
    if (!cmd) {
      pushLine({ kind: "out", tone: "text", text: `zsh: command not found: ${rawName}` });
      return;
    }

    const ctx = {
      t: tRef.current,
      i18n: i18nRef.current,
      years: yearsRef.current,
      print,
      sleep: (ms) => sleep(ms),
      scrollTo,
      clear,
      resumeHref,
    };

    try {
      const result = await cmd.run(ctx, args);
      handleResult(result);
    } catch {
      pushLine({
        kind: "out",
        tone: "text",
        text: `zsh: ${name}: command failed`,
      });
    }
  };

  const completeCommand = (partial) => {
    if (!partial) return partial;
    const matches = COMMANDS.filter((c) => c.name.startsWith(partial));
    if (matches.length === 1) return `${matches[0].name} `;
    return partial;
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const raw = value;
      setValue("");
      runLine(raw);
      return;
    }
    if (e.key === "Tab") {
      // Only swallow Tab when it actually completes something — otherwise
      // it's the visitor's one way out of this input by keyboard, and an
      // unconditional preventDefault() here traps focus inside the terminal
      // (WCAG 2.1.2). Shift+Tab always passes through untouched.
      if (e.shiftKey) return;
      const next = completeCommand(value);
      if (next === value) return;
      e.preventDefault();
      setValue(next);
      return;
    }
    if (e.key === "Escape") {
      inputRef.current?.blur();
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const hist = historyRef.current;
      if (!hist.length) return;
      const nextIndex =
        historyIndexRef.current < 0
          ? hist.length - 1
          : Math.max(0, historyIndexRef.current - 1);
      historyIndexRef.current = nextIndex;
      setValue(hist[nextIndex]);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const hist = historyRef.current;
      if (historyIndexRef.current < 0) return;
      const nextIndex = historyIndexRef.current + 1;
      if (nextIndex >= hist.length) {
        historyIndexRef.current = -1;
        setValue("");
        return;
      }
      historyIndexRef.current = nextIndex;
      setValue(hist[nextIndex]);
    }
  };

  // ---- Render ---------------------------------------------------------------
  // `break-all`: an echoed command is the one place raw, unbounded user input
  // reaches the DOM as ordinary text. `overflow-x-hidden` on the log div only
  // clips visible overflow — it does nothing about the log div's own width,
  // which the hero's grid track (min-width: auto by default, like a flex
  // item) would otherwise happily grow to fit one long unbroken "word" of
  // typed text, dragging the whole page wider with it.
  const WRAP_CLASS = "break-all";

  const renderLine = (line, index) => {
    if (line.kind === "cmd") {
      return (
        <p
          key={line.id}
          className={`${WRAP_CLASS} ${index > 0 ? "mt-2 text-[#8b98a5]" : "text-[#8b98a5]"}`}
        >
          <span className="text-emerald-400">$</span> {line.text}
        </p>
      );
    }
    if (line.kind === "status") {
      return (
        <p key={line.id} className="flex items-center gap-2 text-[#8b98a5]">
          <StatusDot />
          <span className="text-emerald-400">
            {t("Engineer.hero.available").toLowerCase()}
          </span>
        </p>
      );
    }
    return (
      <p key={line.id} className={`${WRAP_CLASS} ${TONE_CLASS[line.tone] || TONE_CLASS.muted}`}>
        {line.text}
      </p>
    );
  };

  const handleLogClick = () => {
    // A drag-to-select gesture also fires a click at mouseup. Focusing
    // unconditionally would collapse that selection the instant it's made,
    // which is the one way to copy anything out of this transcript.
    const selection = window.getSelection?.();
    if (selection && selection.toString().length > 0) return;
    inputRef.current?.focus();
  };

  const handleChange = (e) => {
    setValue(e.target.value);
    setActivelyTyping(true);
    clearTimeout(typingIdleRef.current);
    typingIdleRef.current = setTimeout(() => {
      if (aliveRef.current) setActivelyTyping(false);
    }, 500);
  };

  return (
    <div
      ref={rootRef}
      role="log"
      aria-label={t("Engineer.terminal.regionLabel")}
      aria-busy={booting}
      aria-live={interactive ? "polite" : "off"}
      onClick={handleLogClick}
      className="relative min-h-[16.5rem] max-h-[19rem] overflow-y-auto overflow-x-hidden p-5 font-jmono text-[13px] leading-7"
    >
      {lines.map(renderLine)}

      {typingLine !== null && (
        <p
          className={`${WRAP_CLASS} ${lines.length > 0 ? "mt-2 text-[#8b98a5]" : "text-[#8b98a5]"}`}
        >
          <span className="text-emerald-400">$</span> {typingLine}
          <span
            className="term-cursor is-typing ml-0.5 inline-block h-4 w-2 align-middle bg-emerald-400"
            aria-hidden="true"
          />
        </p>
      )}

      {interactive && (
        <p className="mt-2 flex items-center gap-2 text-[#8b98a5]">
          <span className="text-emerald-400">$</span>
          {/* aria-hidden: the real <input> already gives assistive tech the
              standard per-character echo. Without this, the live region
              re-announces the whole value on every keystroke, on top of that. */}
          <span
            aria-hidden="true"
            className="min-w-0 whitespace-pre-wrap break-all text-[#e6edf3]"
          >
            {value}
          </span>
          <span
            className={
              focused
                ? `term-cursor${
                    activelyTyping ? " is-typing" : ""
                  } inline-block h-4 w-2 shrink-0 bg-emerald-400 align-middle`
                : "inline-block h-4 w-2 shrink-0 border border-emerald-400/50 align-middle"
            }
            aria-hidden="true"
          />
        </p>
      )}

      {/* Pinned to the log's own bottom-left corner rather than left inline in
          the transcript flow: an sr-only element has no top/left of its own,
          so its focus-scroll geometry otherwise follows wherever the last
          transcript line happens to sit — which, after a long command pushes
          it below the fold of this box's *own* scroll, can read to the
          browser as "off-screen" and drag the whole page along when it
          refocuses. Pinned here, it's always exactly where the box already
          auto-scrolls itself to. */}
      {interactive && (
        <input
          ref={inputRef}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="sr-only absolute bottom-0 left-0"
          style={{ fontSize: 16 }}
          aria-label={t("Engineer.terminal.inputLabel")}
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="go"
        />
      )}
    </div>
  );
}
