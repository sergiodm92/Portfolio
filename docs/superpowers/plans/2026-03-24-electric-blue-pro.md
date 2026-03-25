# Electric Blue Pro Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the amber/orange accent with electric blue + cyan, add glassmorphism to cards, and make CTAs pop with gradient glow effects — all to catch recruiter attention.

**Architecture:** Global find-and-replace of amber→blue across Tailwind utility classes in JSX components and raw CSS in tailwind.css. Add glassmorphism (backdrop-blur + translucent bg + blue borders) to cards. Add gradient CTAs and glow effects to Hero. No structural/layout changes.

**Tech Stack:** Tailwind CSS utility classes, CSS modules, raw CSS in tailwind.css

**Spec:** `docs/superpowers/specs/2026-03-24-electric-blue-pro-design.md`

**Note:** This project has no test framework. Verification is visual via `npm run dev` and `npm run build` for compilation checks.

---

### Task 1: Update tailwind.config.js — New Colors and Dark Body Background

**Files:**
- Modify: `tailwind.config.js`

- [ ] **Step 1: Add custom colors to tailwind config**

In `tailwind.config.js`, inside `theme.extend.colors`, add:
```js
'dark-body': '#0a0f1a',
'dark-footer': '#070b14',
```

Replace existing `'dark-footer': '#192132'` with `'dark-footer': '#070b14'`.

- [ ] **Step 2: Commit**

```bash
git add tailwind.config.js
git commit -m "feat: update tailwind config with new dark body/footer colors"
```

---

### Task 2: Update globals.css — Dark Mode CSS Variables

**Files:**
- Modify: `src/styles/globals.css`

- [ ] **Step 1: Update dark mode CSS variables**

Change the dark mode `--background-start-rgb` and `--background-end-rgb` from `0, 0, 0` to `10, 15, 26` (which is #0a0f1a).

- [ ] **Step 2: Commit**

```bash
git add src/styles/globals.css
git commit -m "feat: update dark mode background to deep navy (#0a0f1a)"
```

---

### Task 3: Update tailwind.css — Replace All Amber with Blue

**Files:**
- Modify: `src/assets/css/tailwind.css`

This is the largest change. The file contains compiled Tailwind utility classes with hardcoded amber RGB values. All amber references need to be replaced with blue equivalents.

- [ ] **Step 1: Replace amber-500 RGB values with blue-500**

Find all `rgb(245 158 11` and replace with `rgb(59 130 246` (blue-500).

- [ ] **Step 2: Replace amber-600 RGB values with blue-600**

Find all `rgb(217 119 6` and replace with `rgb(37 99 235` (blue-600).

- [ ] **Step 3: Replace amber-400 RGB values with blue-400**

Find all `rgb(251 191 36` and replace with `rgb(96 165 250` (blue-400).

- [ ] **Step 4: Replace #ffa80f / #FFA80F with #3b82f6**

Find all `#ffa80f` and `#FFA80F` (case-insensitive) and replace with `#3b82f6`.

- [ ] **Step 5: Replace CSS class names amber→blue**

Replace all class name occurrences:
- `.border-amber-500` → `.border-blue-500`
- `.bg-amber-500` → `.bg-blue-500`
- `.text-amber-500` → `.text-blue-500`
- `.text-amber-400` → `.text-blue-400`
- `.from-amber-500` → `.from-blue-500`
- `.to-amber-500` → `.to-blue-500`
- `.hover\:border-amber-500` → `.hover\:border-blue-500`
- `.hover\:border-amber-600` → `.hover\:border-blue-600`
- `.hover\:bg-amber-500` → `.hover\:bg-blue-500`
- `.hover\:bg-amber-600` → `.hover\:bg-blue-600`
- `.hover\:text-amber-500` → `.hover\:text-blue-500`
- `.focus\:border-amber-500` → `.focus\:border-blue-500`
- `.group-hover\:bg-amber-500` → `.group-hover\:bg-blue-500`
- `.before\:bg-amber-500` → `.before\:bg-blue-500`
- `.after\:bg-amber-500` → `.after\:bg-blue-500`
- All dark variants (`.dark\:hover\:border-amber-500` etc.)
- All responsive variants (`.lg\:from-amber-500` etc.)

- [ ] **Step 6: Update navbar link hover/active colors**

In the navbar CSS section (~lines 1537-1554), replace:
- `color: rgb(245 158 11 / 1)` → `color: rgb(96 165 250 / 1)` (for hover, blue-400)
- Active nav-link: `color: rgb(245 158 11 / 1)` → `color: rgb(59 130 246 / 1)` (blue-500)

- [ ] **Step 7: Update navbar sticky for glassmorphism**

In the `.navbar.is-sticky` dark mode section, change:
- `background-color: rgb(22 28 45 / 1)` → `background-color: rgba(15, 23, 42, 0.8)`
- Add `backdrop-filter: blur(12px)` and `-webkit-backdrop-filter: blur(12px)`

In light mode `.navbar.is-sticky`:
- `background-color: rgb(255 255 255 / 1)` → `background-color: rgba(255, 255, 255, 0.8)`
- Add `backdrop-filter: blur(12px)` and `-webkit-backdrop-filter: blur(12px)`

- [ ] **Step 8: Verify build compiles**

Run: `npm run build`
Expected: Build succeeds with no errors.

- [ ] **Step 9: Commit**

```bash
git add src/assets/css/tailwind.css
git commit -m "feat: replace all amber colors with blue in tailwind.css, add navbar glassmorphism"
```

---

### Task 4: Update Hero Section — Gradient Text, CTAs, Glow

**Files:**
- Modify: `src/features/home/views/1-Hero/index.js`

- [ ] **Step 1: Replace amber classes with blue/cyan**

Line 21: `bg-amber-500/5` → `bg-blue-500/5`
Line 44: `text-amber-500` → `text-cyan-400`
Line 48: `text-amber-500` → `text-cyan-400`

- [ ] **Step 2: Update primary CTA button to gradient**

Line 60: Replace:
```
bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600
```
With:
```
bg-gradient-to-r from-blue-500 to-cyan-500 border-blue-500 hover:shadow-lg hover:shadow-blue-500/30
```

- [ ] **Step 3: Update secondary CTA button**

Line 69: Replace all `amber` with `blue`:
```
bg-blue-500/10 hover:bg-blue-500 border-blue-500/10 hover:border-blue-500 text-blue-500 hover:text-white
```

- [ ] **Step 4: Add gradient text to name heading**

Find the name/title heading element and add:
```
bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent
```

- [ ] **Step 5: Add glow behind profile photo**

Wrap the profile image in a `relative` div and add a decorative glow element:
```jsx
<div className="relative">
  <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(59,130,246,0.15)_0%,transparent_70%)] scale-125 -z-10"></div>
  {/* existing image */}
</div>
```

- [ ] **Step 6: Add gradient border to profile photo**

On the profile image element, replace any existing border classes with a gradient border wrapper:
```jsx
<div className="rounded-full p-[2px] bg-gradient-to-r from-blue-500 to-cyan-500">
  <img className="rounded-full" ... />
</div>
```

- [ ] **Step 7: Update counter numbers color**

Find the CountUp or counter number elements and change their text color to `text-blue-400`.

- [ ] **Step 8: Commit**

```bash
git add src/features/home/views/1-Hero/index.js
git commit -m "feat: hero section — gradient text, blue/cyan CTAs, profile glow"
```

---

### Task 5: Update About Section — Glassmorphism Cards, Blue Icons

**Files:**
- Modify: `src/features/home/views/2-About-us/index.js`

- [ ] **Step 1: Replace amber classes with blue**

Line 31: `text-amber-500` → `text-blue-500`
Line 66: Replace all `amber` with `blue` in the button className.
Line 92: Replace `bg-amber-500/10 group-hover:bg-amber-500 text-amber-500` with `bg-blue-500/10 group-hover:bg-blue-500 text-blue-500`.

- [ ] **Step 2: Add glassmorphism to tech cards**

Find tech card containers and update their className:
- Dark mode: `bg-white dark:bg-slate-900` → `bg-white dark:bg-slate-900/60 dark:backdrop-blur-sm dark:border dark:border-blue-500/15`
- Dark hover: `dark:hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/20`
- Light mode: add `border border-blue-500/10 shadow-md shadow-blue-500/10`
- Light hover: `hover:shadow-lg hover:shadow-blue-500/15 hover:border-blue-500/25`

- [ ] **Step 3: Commit**

```bash
git add src/features/home/views/2-About-us/index.js
git commit -m "feat: about section — glassmorphism cards, blue accent icons"
```

---

### Task 6: Update Services Section

**Files:**
- Modify: `src/features/home/views/3-Services/index.js`

- [ ] **Step 1: Replace amber with blue**

Line 32: `text-amber-500` → `text-blue-500`
Line 37: `hover:text-amber-500` → `hover:text-blue-500`

- [ ] **Step 2: Add glassmorphism to service cards if applicable**

If service cards have `bg-white dark:bg-slate-900`, add glassmorphism classes same as Task 5 (both dark and light mode styles).

- [ ] **Step 3: Commit**

```bash
git add src/features/home/views/3-Services/index.js
git commit -m "feat: services section — blue accent"
```

---

### Task 7: Update Banner Section

**Files:**
- Modify: `src/features/home/views/4-Banner/index.js`

- [ ] **Step 1: Replace amber CTA with gradient**

Line 23: Replace:
```
bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600
```
With:
```
bg-gradient-to-r from-blue-500 to-cyan-500 border-blue-500 hover:shadow-lg hover:shadow-blue-500/30
```

- [ ] **Step 2: Commit**

```bash
git add src/features/home/views/4-Banner/index.js
git commit -m "feat: banner section — gradient blue CTA"
```

---

### Task 8: Update Experience Section

**Files:**
- Modify: `src/features/home/views/5-experience/index.js`

- [ ] **Step 1: Replace amber timeline dots with blue**

Lines 64, 93, 119, 146: Replace `after:bg-amber-500` with `after:bg-blue-500`.

- [ ] **Step 2: Commit**

```bash
git add src/features/home/views/5-experience/index.js
git commit -m "feat: experience section — blue timeline dots"
```

---

### Task 9: Update Projects Section — Cards, Modal, Hover Effects

**Files:**
- Modify: `src/features/home/views/6-projects/index.js` — audit for amber classes
- Modify: `src/features/home/views/6-projects/components/card/index.js`
- Modify: `src/features/home/views/6-projects/components/modal/index.jsx`
- Modify: `src/features/home/views/6-projects/components/modal/styles.module.css`

- [ ] **Step 0: Audit 6-projects/index.js for amber references**

Check `6-projects/index.js` for any amber Tailwind classes and replace with blue equivalents.

- [ ] **Step 1: Update card action buttons and hover text**

In `card/index.js`:
- Line 44: `hover:text-amber-500` → `hover:text-blue-500`
- Lines 55, 63, 72, 79: Replace `bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600` with `bg-blue-500 hover:bg-blue-600 border-blue-500 hover:border-blue-600`

- [ ] **Step 2: Add scale hover to project cards**

In `card/index.js`, find the outer card container div and add `hover:scale-[1.02]` to its className.

- [ ] **Step 3: Update modal tech icons**

In `modal/index.jsx` line 33: Replace `bg-amber-500/10 group-hover:bg-amber-500 text-amber-500` with `bg-blue-500/10 group-hover:bg-blue-500 text-blue-500`.

- [ ] **Step 4: Update modal CSS border colors**

In `modal/styles.module.css`:
- Line 23: `#FFA80F` → `#3b82f6`
- Line 42: `#FFA80F` → `#3b82f6`

- [ ] **Step 5: Commit**

```bash
git add src/features/home/views/6-projects/
git commit -m "feat: projects section — blue cards, scale hover, modal blue borders"
```

---

### Task 10: Update Clients and Blog Sections (commented out but consistent)

**Files:**
- Modify: `src/features/home/views/7-clients/index.js`
- Modify: `src/features/home/views/8-blog/index.js`

- [ ] **Step 1: Replace amber in clients section**

In `7-clients/index.js`:
- Line 62: `text-amber-500` → `text-blue-500`
- Line 64: `text-amber-400` → `text-blue-400`
- Line 95: `hover:text-amber-500` → `hover:text-blue-500`

- [ ] **Step 2: Replace amber in blog section**

In `8-blog/index.js`:
- Line 40: `hover:text-amber-500` → `hover:text-blue-500` and `dark:hover:text-amber-500` → `dark:hover:text-blue-500`

- [ ] **Step 3: Commit**

```bash
git add src/features/home/views/7-clients/ src/features/home/views/8-blog/
git commit -m "feat: clients & blog sections — blue accent (currently commented out)"
```

---

### Task 11: Update Contact Form — Inputs and Submit CTA

**Files:**
- Modify: `src/features/home/views/9-contact/index.js`

- [ ] **Step 1: Replace amber focus borders on all form inputs**

Lines 82, 96, 112, 127: Replace `focus:border-amber-500/50 dark:focus:border-amber-500/50` with `focus:border-blue-500/50 dark:focus:border-blue-500/50`.

- [ ] **Step 2: Update submit button to gradient**

Line 142: Replace:
```
bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600
```
With:
```
bg-gradient-to-r from-blue-500 to-cyan-500 border-blue-500 hover:shadow-lg hover:shadow-blue-500/30
```

- [ ] **Step 3: Add glassmorphism to form card**

Find the form container with `bg-white dark:bg-slate-900` and add:
- Dark mode: `dark:bg-slate-900/60 dark:backdrop-blur-sm dark:border dark:border-blue-500/15`
- Light mode: `border border-blue-500/10 shadow-md shadow-blue-500/10`

- [ ] **Step 4: Commit**

```bash
git add src/features/home/views/9-contact/index.js
git commit -m "feat: contact form — blue focus borders, gradient submit CTA"
```

---

### Task 12: Update Navbar.js and NavbarLight.js

**Files:**
- Modify: `src/common/navbar/Navbar.js` — audit for any inline amber Tailwind classes
- Modify: `src/common/navbar/NavbarLight.js`

- [ ] **Step 1: Audit Navbar.js for amber references**

Check `src/common/navbar/Navbar.js` for any amber Tailwind utility classes in JSX and replace with blue equivalents. (CSS-level navbar changes are already handled in Task 3.)

- [ ] **Step 2: Replace all amber on NavbarLight social icon buttons**

Lines 37, 38, 41, 42, 45, 46: Replace `bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600` with `bg-blue-500 hover:bg-blue-600 border-blue-500 hover:border-blue-600`.

- [ ] **Step 3: Commit**

```bash
git add src/common/navbar/Navbar.js src/common/navbar/NavbarLight.js
git commit -m "feat: navbar — audit and blue social icons"
```

---

### Task 13: Update Footer

**Files:**
- Modify: `src/common/footer/Footer.js`

- [ ] **Step 1: Replace amber hover classes on social buttons**

Lines 28, 38, 49, 62: Replace `hover:border-amber-500 dark:hover:border-amber-500 hover:bg-amber-500 dark:hover:bg-amber-500` with `hover:border-blue-500 dark:hover:border-blue-500 hover:bg-blue-500 dark:hover:bg-blue-500`.

- [ ] **Step 2: Update footer background**

If the footer uses `bg-dark-footer`, the tailwind.config.js change in Task 1 already handles this. If it uses a hardcoded class, update to the new darker color.

- [ ] **Step 3: Commit**

```bash
git add src/common/footer/Footer.js
git commit -m "feat: footer — blue hover social icons"
```

---

### Task 14: Update Switcher — Back-to-Top Button

**Files:**
- Modify: `src/common/swich/Switcher.js`

- [ ] **Step 1: Replace amber on back-to-top button**

Line 116: Replace `bg-amber-500` with `bg-blue-500`.

- [ ] **Step 2: Commit**

```bash
git add src/common/swich/Switcher.js
git commit -m "feat: switcher — blue back-to-top button"
```

---

### Task 15: Audit main-layout/index.js

**Files:**
- Modify: `src/common/main-layout/index.js` — check for body bg class

- [ ] **Step 1: Check and update body background class**

If `main-layout/index.js` sets a background class on the body/wrapper element, update it to use `bg-dark-body` (which maps to `#0a0f1a` via Task 1's tailwind config change). If no bg class is set, no change needed.

- [ ] **Step 2: Commit (if changes were made)**

```bash
git add src/common/main-layout/index.js
git commit -m "feat: main layout — dark body background"
```

---

### Task 16: Final Build Verification

- [ ] **Step 1: Run full build**

```bash
npm run build
```

Expected: Build succeeds with zero errors.

- [ ] **Step 2: Visual check with dev server**

```bash
npm run dev
```

Open http://localhost:3000 and verify:
- All amber/orange is gone, replaced with blue/cyan
- Hero gradient text renders correctly
- CTAs have gradient and glow on hover
- Cards have glassmorphism in dark mode
- Navbar is translucent with blur when sticky
- Footer social icons hover blue
- Contact form inputs focus blue
- Back-to-top button is blue

- [ ] **Step 3: Final commit if any fixes needed**
