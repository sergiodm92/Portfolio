# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Dev server at localhost:3000
npm run build    # Production build
npm run start    # Start production server
```

No test framework is configured. **`npm run lint` is not usable**: ESLint has never
been set up here, so `next lint` drops into its interactive setup wizard and hangs
in a non-interactive shell. Do not run it in automation.

## Architecture

Personal portfolio site built with **Next.js 14 (Pages Router)**, Tailwind CSS and
i18next (English/Spanish).

**Path alias:** `@/*` maps to `./src/*` (jsconfig.json).

### Landing models — read this first

The site ships **two interchangeable full-page landings**. `src/pages/index.js` does
not render sections itself; it resolves whichever landing is active:

```
src/pages/index.js
  └─ resolveLanding(ACTIVE_LANDING)   src/landings/registry.js
       ├─ "engineer"  → src/landings/engineer/   ← ACTIVE by default
       └─ "classic"   → src/landings/classic/    ← legacy, still wired up
```

`ACTIVE_LANDING` lives in `src/config/landing.config.js` and defaults to `engineer`.
`NEXT_PUBLIC_LANDING` overrides it (`NEXT_PUBLIC_LANDING=classic npm run dev`).
The registry lazy-loads each landing with `next/dynamic`, so only the active one
reaches the client bundle.

**Almost every change belongs in `src/landings/engineer/`.** `classic` and the
`src/features/home/` tree behind it are the previous design, kept working but not
what the deployed site shows.

### Engineer landing (active)

Blueprint/terminal aesthetic, dark-only — it ignores the class-based dark mode
entirely and hardcodes its palette.

```
src/landings/engineer/
├── index.js              # page shell: fonts, grid backdrop, section order
├── fonts.js              # Archivo + JetBrains Mono via next/font/google
├── seo.js                # canonical URL, contact details, per-language meta, Person JSON-LD
├── seo-projects.js       # ItemList JSON-LD covering every project
├── components/
│   ├── Seo.js            # all <Head> tags + syncs <html lang> with the UI language
│   ├── Carousel.js       # CardCarousel + ImageCarousel (native CSS scroll-snap)
│   ├── primitives.js     # Section, SectionHeading, Card, Button
│   ├── BinaryField.js, Counter.js, Lightbox.js, Logo.js
└── sections/             # Nav, Hero, Principles, Stack, Experience,
                          # Projects, Contributions, Contact, Footer
```

**Palette** (mirror these exactly when adding UI): background `#0a0e13`, text
`#e6edf3`, accent `emerald-400` / `#34d399`, muted `#8b98a5`, dim `#5c6873`,
borders `#1d2733`. The landing has its own Nav and Footer — it does not use
`src/common/navbar`, `src/common/footer` or the dark-mode `Switcher`.

**Two gotchas worth knowing before editing:**

- `CardCarousel` measures `track.children` with `offsetLeft`/`offsetWidth` to drive
  scroll-snap. A child hidden with `display: none` measures zero and breaks the
  index maths, so you cannot render-and-hide cards inside a carousel.
- `Projects` only renders the first `INITIAL_COUNT` (6) cards until the visitor
  presses "Show all projects", which keeps the rest out of the server-rendered
  HTML. `seo-projects.js` exists to publish the full list as structured data
  instead — keep it in sync if the projects data changes.

### Classic landing (legacy)

`src/landings/classic/index.js` wraps `HomeContainer` in `MainLayout`.

- **MainLayout** (`src/common/main-layout/`) — 3-second loader, navbar, dark-mode
  switcher, footer.
- **HomeContainer** (`src/features/home/container/`) — renders the numbered section
  directories in `src/features/home/views/` (`1-Hero` … `10-contributions`).
  `7-clients` and `8-blog` are commented out.
- Formik, Yup, react-slick and react-modal-video are used **only** here
  (`9-contact`, `6-projects`, `7-clients`). The engineer landing uses none of them,
  so do not reach for those libraries in new work.

## Shared building blocks

**Data** — plain JS modules in `src/Data/`, consumed by both landings:

| File | Holds |
|---|---|
| `projects.js` | `projects` array + `getProjectImages`; title, subtitle, image, website/youtube links, technologies, and `info.text` (an i18n key) |
| `experience.js` | `experienceData` — company, role, period, `descriptionKey` |
| `data.js` | technology/expertise data and misc page content |

**i18n** — `src/translate/i18n.js` initialises i18next with `en.json` and `es.json`
inlined as resources; the engineer landing reads the `Engineer.*` namespace.
Language is switched **client-side** and remembered in `localStorage`; there are no
`/es` routes. That is why the server always renders English and why English is the
canonical language for SEO. `Seo.js` keeps `<html lang>` in step on the client.

> **Never edit `src/translate/*.json` with a JSON serializer.** Their indentation is
> inconsistent (some keys sit at column 0), so `json.dump`/`JSON.stringify` rewrites
> the whole file and turns a three-line change into a 375-line diff. Use an anchored
> text replacement.

**Scroll reveals** — `useScrollAnimation` (`src/common/hooks/`) observes every
`[data-animate]` element and adds `is-visible` when it enters the viewport.
Elements start at `opacity: 0`, with a stagger via `data-delay`, so a screenshot
taken mid-transition will show blank blocks; that is the animation, not a bug.

**Contributions** — `useContributions` calls `/api/contributions`, which queries the
GitHub GraphQL API. The contribution calendar is not available over REST, and
GraphQL needs a token even for data that is public on the profile page.

## API routes

| Route | Does |
|---|---|
| `/api/contact` | Engineer contact form. Plain `fetch` POST → nodemailer over Gmail. Escapes HTML and has a honeypot field (`company`). No EmailJS despite the dependency still being in package.json. |
| `/api/contributions` | GitHub contribution calendar via GraphQL. |

## SEO layer

`components/Seo.js` owns the whole `<head>`: title, description, canonical, Open
Graph, Twitter card, and two `application/ld+json` blocks (`Person` from `seo.js`,
`ItemList` from `seo-projects.js`). Title and description follow the active
language; everything else is canonical English.

`public/` also carries `robots.txt`, `sitemap.xml` and `og-image.png`. The OG image
is generated — rerun `python3 scripts/generate-og-image.py` after changing the
headline or palette rather than editing the PNG.

Contact details (email, LinkedIn, GitHub) are defined **once** in `seo.js` and
imported from there. Do not re-declare them in a section component.

## Environment

Copy `.env.example` to `.env`. `NEXT_PUBLIC_SITE_URL` sets the canonical/OG origin
and falls back to the production Vercel URL; `GMAIL_USER` / `GMAIL_APP_PASSWORD` /
`MAIL_TO` drive the contact form; `GITHUB_USERNAME` / `GITHUB_TOKEN` (classic PAT
with `read:user`) drive the contributions calendar.

## Tailwind config

`darkMode: "class"` and `important: true`. Custom breakpoint `lg_992`. The named
colors (`dark`, `black`, `dark-footer`, `dark-body`) and the `amber-500` accent
belong to the **classic** landing; the engineer landing ignores them and uses
arbitrary hex values plus `emerald-400`. Font families: `poppins` (classic),
`archivo` and `jmono` (engineer).
