# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Dev server at localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint
```

No test framework is configured.

## Architecture

Personal portfolio site built with **Next.js 14 (Pages Router)**, Tailwind CSS, and i18next (English/Spanish).

**Path alias:** `@/*` maps to `./src/*` (configured in jsconfig.json).

### Page Structure

Single-page portfolio. `src/pages/index.js` renders `HomeContainer` inside `MainLayout`.

- **MainLayout** (`src/common/main-layout/`) — wraps all pages with a 3-second loader, navbar, dark mode switcher, and footer
- **HomeContainer** (`src/features/home/container/`) — orchestrates numbered section components in order

### Sections (`src/features/home/views/`)

Numbered directories (1-Hero through 9-contact). Sections 7-clients and 8-blog are currently commented out in HomeContainer.

### Key Patterns

- **Dark mode:** class-based strategy via Tailwind. Switcher component toggles the `dark` class on `<html>`.
- **i18n:** `src/translate/i18n.js` configures i18next. Translations in `src/translate/en.json` and `src/translate/es.json`. Language preference stored in localStorage.
- **Contact form:** Uses Formik + Yup validation with EmailJS for sending emails. Toast notifications via react-hot-toast.
- **Static data:** Technology/expertise data in `src/Data/data.js`, project data in `src/features/home/views/6-projects/data.js`.
- **Styling:** Mix of Tailwind utility classes, CSS modules (e.g., contact form), and styled-components. Slick carousel CSS loaded from CDN in `_document.js`.

### Tailwind Config

Custom color palette with amber-500 as primary accent. Custom breakpoint `lg_992`. Dark mode colors use slate tones.
