# Electric Blue Pro — Portfolio Restyling

## Goal

Restyle the entire portfolio to catch recruiters' attention. Replace the current amber/orange accent with an electric blue + cyan scheme, add glassmorphism to cards, and make CTAs impossible to ignore with gradient glow effects.

## Color Palette

| Token | Current | New | Usage |
|-------|---------|-----|-------|
| Accent primary | `amber-500` (#f59e0b) | `blue-500` (#3b82f6) | Links, active states, icons |
| Accent hover | `amber-600` (#d97706) | `blue-600` (#2563eb) | Hover states |
| Accent light | `amber-500/10` | `blue-500/10` | Subtle backgrounds |
| Accent secondary | — | `cyan-500` (#06b6d4) | Gradients end, typed text |
| Dark body bg | `#161c2d` (black) | `#0a0f1a` | Page background |
| Dark card bg | `slate-900` solid | `slate-900/60` + `backdrop-blur-sm` | Cards, glassmorphism |
| Card border | none / gray-800 | `blue-500/15`, hover `blue-500/40` | Glassmorphism borders |
| Dark footer bg | `#192132` | `#070b14` | Footer |
| Glow shadow | — | `blue-500/20` to `blue-500/30` | Hover glow on cards & CTAs |
| Text primary | white / slate-200 | `slate-100` (#f1f5f9) | Headings, body |
| Text secondary | `slate-400` | `slate-400` (#94a3b8) | Subtitles, descriptions |

Light mode: same blue accent, white backgrounds, blue-tinted subtle shadows.

## Components

### Navbar
- Sticky state: modify `.navbar.is-sticky` in `tailwind.css` to use `background-color: rgba(15, 23, 42, 0.8)` with `backdrop-filter: blur(12px)` in dark mode
- Nav link hover: replace hardcoded `rgb(245 158 11)` in `tailwind.css` with `rgb(96 165 250)` (blue-400)
- Nav link active: replace `rgb(245 158 11)` with `rgb(59 130 246)` (blue-500)
- Light sticky: `bg-white/80 backdrop-blur-md`
- `.navbarMobileClose` border: replace `#ffa80f` with `#3b82f6` in `tailwind.css`
- `NavbarLight.js`: replace amber classes on social icon buttons with blue equivalents

### Hero Section
- Name text: `bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent font-bold`
- TypeAnimation color: `text-cyan-400`
- Profile photo: border with blue-to-cyan gradient
- Counter numbers: `text-blue-400`
- Primary CTA: `bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:shadow-lg hover:shadow-blue-500/30`
- Secondary CTA: `bg-blue-500/10 border-blue-500/30 text-blue-400 hover:bg-blue-500 hover:text-white`
- Decorative glow: radial-gradient blue behind profile photo

### About Section — Tech Cards
- Card bg: `bg-slate-900/60 backdrop-blur-sm border border-blue-500/15`
- Hover: `border-blue-500/40 shadow-lg shadow-blue-500/20`
- Icon background: `bg-blue-500/10 group-hover:bg-blue-500`
- Icon text: `text-blue-500 group-hover:text-white`

### Projects Section
- Card overlay: `from-transparent to-slate-900/90`
- Hover: `hover:scale-[1.02]` + glow shadow
- Action buttons: `bg-blue-500 hover:bg-blue-600 border-blue-500 hover:border-blue-600`

### Project Modal
- Border: `border-blue-500` (replaces `#FFA80F`)
- Close button border: `border-blue-500`

### Contact Form
- Input focus: `focus:border-blue-500/50 dark:focus:border-blue-500/50`
- Submit button: gradient `from-blue-500 to-cyan-500`
- Section bg dark: `bg-slate-800` (no change)
- Card: glassmorphism same as other cards

### Footer
- Background: `#070b14`
- Social icons: `hover:border-blue-500 hover:bg-blue-500`

### Switcher & Back-to-top
- `bg-blue-500` replaces `amber-500`

### Services, Banner, Experience Sections
- Same amber→blue replacement pattern as above
- Cards get glassmorphism treatment

### Clients Section (7-clients)
- Quote icon: `text-blue-500` replaces `text-amber-500`
- Star ratings: `text-blue-400` replaces `text-amber-400`
- Client names hover: `hover:text-blue-500`
- Note: this section is currently commented out in HomeContainer but should be updated for consistency

### Blog Section (8-blog)
- Link hover: `hover:text-blue-500 dark:hover:text-blue-500`
- Note: also currently commented out but updated for consistency

## Animations

- Cards: `hover:scale-[1.02]` with `transition-all duration-500`
- Glow: `hover:shadow-lg hover:shadow-blue-500/20`
- Hero photo: `absolute` pseudo-element behind photo with `background: radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)`, sized ~120% of photo, centered, `z-[-1]`
- All existing transitions (500ms cubic-bezier) remain unchanged

## Color Variant Clarification

- `blue-500` / `cyan-500`: used for backgrounds, borders, fills (buttons, icons, card borders)
- `blue-400` / `cyan-400`: used for text on dark backgrounds (better readability contrast)
- This follows standard Tailwind convention: lighter shades for text, standard shades for UI elements

## Light Mode Details

- Cards: `bg-white border border-blue-500/10 shadow-md shadow-blue-500/10`
- Card hover: `shadow-lg shadow-blue-500/15 border-blue-500/25`
- No backdrop-blur in light mode (not needed on opaque white)
- Buttons and accent colors: same as dark mode

## Out of Scope

- `HeroTwo.js` and `HeroThree.js` — alternate hero layouts, not currently used
- `tailwind.min.css` / `tailwind.min.css.map` — regenerated from `tailwind.css`

## What Does NOT Change

- Poppins font family
- Layout/grid structure of all sections
- i18n system
- TypeAnimation & CountUp logic (only colors change)
- Styled-component React icon (keeps cyan #61dbfb)
- CSS module structure (only color values change)
- Responsive breakpoints
- Dark mode toggle mechanism (class-based)

## Files to Modify

1. `tailwind.config.js` — new colors, dark body bg
2. `src/styles/globals.css` — CSS variables for new bg colors
3. `src/assets/css/tailwind.css` — navbar, btn, form-input amber→blue replacements
4. `src/features/home/views/1-Hero/index.js` — gradient text, CTAs, glow
5. `src/features/home/views/2-About-us/index.js` — card glassmorphism, icon colors
6. `src/features/home/views/3-Services/index.js` — amber→blue
7. `src/features/home/views/4-Banner/index.js` — amber→blue
8. `src/features/home/views/5-experience/index.js` — amber→blue
9. `src/features/home/views/6-projects/index.js` — cards, hover, scale
10. `src/features/home/views/6-projects/components/card/index.js` — action button amber→blue
11. `src/features/home/views/6-projects/components/modal/index.jsx` — tech icon amber→blue
12. `src/features/home/views/6-projects/components/modal/styles.module.css` — border color
13. `src/features/home/views/7-clients/index.js` — amber→blue (commented out section)
14. `src/features/home/views/8-blog/index.js` — amber→blue (commented out section)
15. `src/features/home/views/9-contact/index.js` — form inputs, CTA
16. `src/common/navbar/Navbar.js` — glassmorphism sticky, link colors
17. `src/common/navbar/NavbarLight.js` — social icon amber→blue
18. `src/common/footer/Footer.js` — bg, social icons
19. `src/common/swich/Switcher.js` — blue accent
20. `src/common/main-layout/index.js` — if body bg class needed
