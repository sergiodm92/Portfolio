/**
 * Engineer landing — command registry for the hero's live terminal.
 *
 * Every command reads data the rest of the site already has: NAV_LINKS (the
 * same array the sticky nav renders from), expertiseData/experienceData
 * (Stack and Experience), and the resume/contact rules already in
 * Contact.js and seo.js. Nothing here is invented for the effect — a command
 * that cannot be backed by real data on the page is not in this list.
 *
 * `run(ctx, args)` may return:
 *   - null/undefined      — nothing further to print (command already used
 *                            ctx.print/ctx.scrollTo/ctx.clear itself)
 *   - a string             — one output line
 *   - an array of strings  — one output line per entry
 *   - { kind: "status" }   — sentinel Terminal.js renders with the StatusDot
 * `args` are the command's arguments, already lower-cased.
 */
import { NAV_LINKS } from "../nav-links";
import { GITHUB_URL, LINKEDIN_URL } from "../seo";
import { expertiseData } from "@/Data/data";
import { experienceData } from "@/Data/experience";

const CATEGORY_ORDER = ["languages", "frontend", "backend", "database", "tools"];

// Deterministic-looking short hash for "git log" — stable per company id,
// not a real commit. FNV-1a: cheap, and stable across renders is all this
// needs (it is decoration, not identity).
const shortHash = (seed) => {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7);
};

const triggerDownload = (href) => {
  const a = document.createElement("a");
  a.href = href;
  a.download = "";
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
};

export const COMMANDS = [
  {
    name: "help",
    args: "",
    describeKey: "Engineer.terminal.help.help",
    run: ({ t }) =>
      COMMANDS.map(
        (c) => `${c.name}${c.args ? ` ${c.args}` : ""} — ${t(c.describeKey)}`
      ),
  },
  {
    name: "ls",
    args: "",
    describeKey: "Engineer.terminal.help.ls",
    run: () => NAV_LINKS.map((link) => `${link.id}/`),
  },
  {
    name: "cd",
    args: "<section>",
    describeKey: "Engineer.terminal.help.cd",
    run: ({ scrollTo, t }, args) => {
      const target = (args[0] || "").replace(/^~\/?/, "");
      if (!target || target === "~") {
        scrollTo(null);
        return "~";
      }
      const link = NAV_LINKS.find((l) => l.id === target);
      if (!link) return `cd: ${target}: ${t("Engineer.terminal.output.noSuchSection")}`;
      scrollTo(link.id);
      return `~/${link.id}`;
    },
  },
  {
    name: "cat",
    args: "stack",
    describeKey: "Engineer.terminal.help.cat",
    run: ({ t }, args) => {
      if (args[0] !== "stack") {
        return `cat: ${args[0] || ""}: ${t("Engineer.terminal.output.noSuchFile")}`;
      }
      return CATEGORY_ORDER.map((category) => {
        const items = expertiseData.filter((tech) => tech.category === category);
        if (!items.length) return null;
        return `${t(`Engineer.stack.${category}`).toLowerCase()}: ${items
          .map((tech) => tech.title)
          .join(", ")}`;
      }).filter(Boolean);
    },
  },
  {
    name: "git",
    args: "log",
    describeKey: "Engineer.terminal.help.git",
    run: ({ t }, args) => {
      if (args[0] !== "log") {
        return `git: ${t("Engineer.terminal.output.unknownSubcommand")} '${args[0] || ""}'`;
      }
      return experienceData.map((entry) => {
        // Only Data/experience.js's ongoing entry ends this way; the fixed
        // period strings on the others pass through untouched. Keeps this in
        // step with how Experience.js shows the same entry as "Present"/
        // "Actualidad" instead of the raw data string.
        const period = entry.period.replace(
          /-now$/,
          `-${t("Engineer.experience.present")}`
        );
        return `${shortHash(entry.id)} ${entry.company} — ${entry.role} (${period})`;
      });
    },
  },
  {
    name: "open",
    args: "github|linkedin",
    describeKey: "Engineer.terminal.help.open",
    run: ({ t }, args) => {
      const targets = { github: GITHUB_URL, linkedin: LINKEDIN_URL };
      // hasOwnProperty guard: a plain object lookup on raw user input also
      // resolves inherited keys — `open __proto__` or `open constructor`
      // would otherwise return Object.prototype/the constructor function,
      // which window.open happily stringifies into a bogus same-origin tab.
      const url = Object.prototype.hasOwnProperty.call(targets, args[0] || "")
        ? targets[args[0]]
        : null;
      if (!url) return t("Engineer.terminal.output.openUsage");
      window.open(url, "_blank", "noopener,noreferrer");
      return `${t("Engineer.terminal.output.opening")} ${url}`;
    },
  },
  {
    name: "curl",
    args: "resume",
    describeKey: "Engineer.terminal.help.curl",
    run: ({ t, resumeHref }, args) => {
      if (args[0] !== "resume") {
        return `curl: ${t("Engineer.terminal.output.couldNotResolve")} ${args[0] || ""}`;
      }
      triggerDownload(resumeHref);
      return `${t("Engineer.terminal.output.downloading")} ${resumeHref.split("/").pop()}`;
    },
  },
  {
    name: "lang",
    args: "es|en",
    describeKey: "Engineer.terminal.help.lang",
    run: ({ i18n, t }, args) => {
      const next = args[0];
      if (next !== "es" && next !== "en") {
        return t("Engineer.terminal.output.locale", { lang: i18n.language });
      }
      i18n.changeLanguage(next);
      localStorage.setItem("language", next);
      return t("Engineer.terminal.output.locale", { lang: next });
    },
  },
  {
    name: "clear",
    args: "",
    describeKey: "Engineer.terminal.help.clear",
    run: ({ clear }) => {
      clear();
      return null;
    },
  },
  {
    name: "exit",
    args: "",
    describeKey: "Engineer.terminal.help.exit",
    run: async ({ print, sleep, scrollTo, t }) => {
      print(t("Engineer.terminal.output.exitSaving"));
      await sleep(320);
      print(t("Engineer.terminal.output.exitDone"));
      scrollTo("__footer__");
      return null;
    },
  },
  {
    name: "sudo",
    args: "hire sergio",
    describeKey: "Engineer.terminal.help.sudo",
    run: async ({ print, sleep, scrollTo, t }, args) => {
      if (args.join(" ") !== "hire sergio") {
        return t("Engineer.terminal.output.sudoDenied");
      }
      print(t("Engineer.terminal.output.sudoPassword"));
      await sleep(650);
      print(t("Engineer.terminal.output.sudoGranted"), "accent");
      await sleep(450);
      scrollTo("contact");
      return null;
    },
  },
  {
    name: "whoami",
    args: "",
    describeKey: "Engineer.terminal.help.whoami",
    run: () => "sergio.david",
  },
  {
    name: "role",
    args: "",
    describeKey: "Engineer.terminal.help.role",
    run: ({ t }) => t("Engineer.hero.terminalRole"),
  },
  {
    name: "uptime",
    args: "--career",
    describeKey: "Engineer.terminal.help.uptime",
    run: ({ t, years }) => t("Engineer.hero.terminalUptime", { years }),
  },
  {
    name: "status",
    args: "",
    describeKey: "Engineer.terminal.help.status",
    run: () => ({ kind: "status" }),
  },
];

export const findCommand = (name) => COMMANDS.find((c) => c.name === name);
