# Fase A: Interactividad y Animaciones — Design Spec

## Goal

Add scroll-triggered animations, parallax, and improved hover effects to the portfolio using only CSS and a vanilla JS IntersectionObserver. Zero new dependencies. Animations fire once per element. Hero and Projects sections get pronounced effects; all other sections get subtle animations.

## System Base: useScrollAnimation Hook

A custom React hook (`src/common/hooks/useScrollAnimation.js`) that:
- Creates an IntersectionObserver with `threshold: 0.15`
- Observes all elements with `data-animate` attribute
- When an element enters viewport, adds class `is-visible` and stops observing it (animate once)
- Hook is called once in `MainLayout` so it covers the entire page

### Usage Pattern

```jsx
<div data-animate="fade-up">Content</div>
<div data-animate="fade-up-pronounced">Content</div>
<div data-animate="scale-in">Content</div>
<div data-animate="fade-in">Content</div>
```

For staggered children:
```jsx
<div data-animate="fade-up" data-delay="0">Card 1</div>
<div data-animate="fade-up" data-delay="1">Card 2</div>
<div data-animate="fade-up" data-delay="2">Card 3</div>
```

`data-delay="N"` maps to `transition-delay: calc(N * 100ms)`.

## CSS Animations (in globals.css)

### Base State (before visible)
All `[data-animate]` elements start with `opacity: 0` and their respective transform offset. `transition` handles the animation when `is-visible` is added.

```css
/* Base: all animated elements start invisible */
[data-animate] {
  opacity: 0;
  transition: opacity 600ms ease-out, transform 600ms ease-out;
}

/* Variant initial transforms */
[data-animate="fade-up"] {
  transform: translateY(15px);
}

[data-animate="fade-up-pronounced"] {
  transform: translateY(40px);
  transition-duration: 700ms;
}

[data-animate="fade-in"] {
  transition-duration: 500ms;
}

[data-animate="scale-in"] {
  transform: scale(0.95);
  transition-duration: 500ms;
}

/* Visible state: applied by IntersectionObserver */
[data-animate].is-visible {
  opacity: 1;
  transform: none;
}

/* Accessibility: disable animations for users who prefer reduced motion */
@media (prefers-reduced-motion: reduce) {
  [data-animate] {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
```

### Stagger Delays

```css
[data-delay="0"] { transition-delay: 0ms; }
[data-delay="1"] { transition-delay: 100ms; }
[data-delay="2"] { transition-delay: 200ms; }
[data-delay="3"] { transition-delay: 300ms; }
[data-delay="4"] { transition-delay: 400ms; }
[data-delay="5"] { transition-delay: 500ms; }
```

### Glow Pulse (Hero photo + Project card hover)

```css
@keyframes glow-pulse {
  0%, 100% { opacity: 0.15; }
  50% { opacity: 0.25; }
}

/* Continuous glow on hero photo */
.animate-glow-pulse {
  animation: glow-pulse 3s ease-in-out infinite;
}

/* Glow pulse on project card hover via box-shadow */
.project-card-glow {
  transition: box-shadow 500ms ease;
}
.project-card-glow:hover {
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.25), 0 0 40px rgba(59, 130, 246, 0.1);
}
```

## Per-Component Changes

### Hero (`src/features/home/views/1-Hero/index.js`)
- Title/greeting: `data-animate="fade-up-pronounced" data-delay="0"`
- TypeAnimation span: `data-animate="fade-up-pronounced" data-delay="1"`
- Subtitle paragraph: `data-animate="fade-up-pronounced" data-delay="2"`
- CTA buttons div: `data-animate="fade-up-pronounced" data-delay="3"`
- Profile photo container: `data-animate="scale-in"`
- Glow div behind photo: add `animate-glow-pulse` class (CSS animation loop)
- Counter cards: `data-animate="fade-up" data-delay="0"` and `data-delay="1"`

### About (`src/features/home/views/2-About-us/index.js`)
- Section title: `data-animate="fade-up"`
- Profile image: `data-animate="fade-in"`
- Description text: `data-animate="fade-up" data-delay="1"`
- Each tech card: `data-animate="fade-up" data-delay="N"` (N = index of card)
- Tech cards hover: add `hover:-translate-y-1 transition-transform duration-300`

### Services (`src/features/home/views/3-Services/index.js`)
- Section title: `data-animate="fade-up"`
- Each service card: `data-animate="fade-up" data-delay="N"`

### Banner (`src/features/home/views/4-Banner/index.js`)
- CTA and text: `data-animate="fade-up"`

### Experience (`src/features/home/views/5-experience/index.js`)
- Section title: `data-animate="fade-up"`
- Each timeline item: `data-animate="fade-up" data-delay="N"`

### Projects (`src/features/home/views/6-projects/index.js` and `card/index.js`)
- Section title: `data-animate="fade-up-pronounced"`
- Each project card: `data-animate="scale-in" data-delay="N"`
- Card hover: add `project-card-glow` class (box-shadow glow on hover, defined in globals.css)

### Clients (`src/features/home/views/7-clients/index.js`) — Currently Commented Out
- If/when re-enabled: section title `data-animate="fade-up"`, testimonial cards `data-animate="fade-up" data-delay="N"`
- No changes needed now since the section is commented out in HomeContainer

### Blog (`src/features/home/views/8-blog/index.js`) — Currently Commented Out
- If/when re-enabled: section title `data-animate="fade-up"`, blog cards `data-animate="fade-up" data-delay="N"`
- No changes needed now since the section is commented out in HomeContainer

### Contact (`src/features/home/views/9-contact/index.js`)
- Section title: `data-animate="fade-up"`
- Contact info column: `data-animate="fade-up" data-delay="0"`
- Form column: `data-animate="fade-up" data-delay="1"`

## Parallax on Hero Photo

A minimal scroll handler in `MainLayout` or the Hero component:

```js
useEffect(() => {
  const handleScroll = () => {
    if (window.innerWidth > 768) {
      document.documentElement.style.setProperty('--scroll-y', window.scrollY * 0.3 + 'px');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

Hero photo gets: `style={{ transform: 'translateY(var(--scroll-y, 0))' }}`

Only active on screens > 768px. The `{ passive: true }` ensures no scroll jank.

## Navbar Animated Underline

Add an animated underline using `::after` to nav links.

Add these rules in `src/styles/globals.css` (NOT in `tailwind.css` — that file is compiled/vendor-style and fragile to hand-edit). Use the full selector chain to match existing specificity in `tailwind.css`:

```css
.navbar .navigation .navbar-nav .nav-link {
  position: relative;
}

.navbar .navigation .navbar-nav .nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 0;
  height: 2px;
  background: rgb(59 130 246); /* blue-500 */
  transition: width 300ms ease, left 300ms ease;
}

.navbar .navigation .navbar-nav .nav-link:hover::after,
.navbar .navigation .navbar-nav .nav-link.active::after {
  width: 100%;
  left: 0;
}
```

Dark mode: same blue color (already visible on dark backgrounds). No changes needed to Navbar.js or NavbarLight.js — this is CSS only.

## Files to Create

1. `src/common/hooks/useScrollAnimation.js` — IntersectionObserver hook (directory `src/common/hooks/` must be created)

## Files to Modify

1. `src/styles/globals.css` — animation CSS classes, glow-pulse keyframes, stagger delays, navbar underline
2. `src/common/main-layout/index.js` — call useScrollAnimation hook
4. `src/features/home/views/1-Hero/index.js` — data-animate attributes, parallax style
5. `src/features/home/views/2-About-us/index.js` — data-animate attributes, hover translate
6. `src/features/home/views/3-Services/index.js` — data-animate attributes
7. `src/features/home/views/4-Banner/index.js` — data-animate attributes
8. `src/features/home/views/5-experience/index.js` — data-animate attributes
9. `src/features/home/views/6-projects/index.js` — data-animate on title
10. `src/features/home/views/6-projects/components/card/index.js` — data-animate, hover glow
11. `src/features/home/views/9-contact/index.js` — data-animate attributes

## What Does NOT Change

- No new npm dependencies
- Layout/grid structure unchanged
- Color palette unchanged (stays Electric Blue Pro)
- i18n, dark mode, form logic — untouched
- Mobile layouts — unchanged (parallax disabled on mobile)
