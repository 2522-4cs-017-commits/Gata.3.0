# CLAUDE.md — Complete Website Specification & React Migration Blueprint

Use this document as the **complete source of truth** to recreate the **GATA 3.0 — GU TECH AI Talent Accelerator and Internship** website in **React** with 100% visual, structural, copy, accessibility, and behavioral fidelity.

The original site is a single-file static site (`index.html`, 2,183 lines) with zero external JS libraries. Every color, spacing value, font, SVG, copy block, table row, FAQ, form validation rule, and interactive SVG-to-PNG card generator behavior is specified verbatim below.

---

## 1. Tech Stack & Recommended React Architecture

- **Framework:** React 18+ (Vite + React, or Next.js client SPA). No UI component library or Tailwind dependency is needed—the entire styling system is pure CSS using custom properties and responsive media queries (given verbatim in Section 3).
- **Fonts:** Load Google Fonts in `public/index.html` / `index.html`:
  ```html
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;800&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  ```
- **Page Title & Meta:**
  - `<title>GATA 3.0 — GU TECH AI Talent Accelerator and Internship</title>`
  - `<meta name="description" content="Four days of focused technical learning at GU TECH. Learn, build, stand out, and explore an internship opportunity for top performers." />`
- **Favicon (`image/svg+xml`):**
  ```svg
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 2C0 0.895431 0.895431 0 2 0H14C15.1046 0 16 0.895431 16 2V14C16 15.1046 15.1046 16 14 16H2C0.895431 16 0 15.1046 0 14V2Z" fill="#2C2C2C"/>
    <path d="M9.50049 8.00043C9.77637 8.00071 10.0012 8.22457 9.99463 8.50043C9.96213 9.8546 9.7985 11.0857 9.54346 12.0209C9.40139 12.5418 9.22308 13.0001 9.00439 13.3393C8.80014 13.656 8.47201 14.0002 8.00049 14.0004C7.52881 14.0004 7.20092 13.6561 6.99658 13.3393C6.77785 13.0001 6.59961 12.5419 6.45752 12.0209C6.41638 11.8701 6.37825 11.7109 6.34229 11.5453C6.27454 11.2324 6.52935 10.9512 6.84912 10.9682C7.07892 10.9808 7.27644 11.1479 7.32666 11.3725C7.35676 11.5072 7.38904 11.6361 7.42236 11.7582C7.55165 12.2322 7.69634 12.58 7.83643 12.7973C7.91904 12.9251 8.08204 12.9253 8.16455 12.7973C8.3046 12.58 8.44937 12.2321 8.57861 11.7582C8.80619 10.9237 8.96224 9.78447 8.99463 8.50043C9.00164 8.22442 9.22438 8.00043 9.50049 8.00043ZM4.45361 6.34222C4.76614 6.27474 5.04808 6.52962 5.03174 6.84906C5.01983 7.07908 4.85213 7.27706 4.62744 7.32758C4.49318 7.35763 4.36448 7.39007 4.24268 7.42328C3.76898 7.5525 3.42095 7.69733 3.20361 7.83734C3.07577 7.91994 3.07564 8.08295 3.20361 8.16547C3.42098 8.30545 3.76908 8.45035 4.24268 8.57953C5.06635 8.8041 6.1872 8.95849 7.45068 8.99359H7.50732C7.78036 8.99773 8.00026 9.22052 8.00049 9.49359C8.00049 9.77226 7.77223 9.99805 7.49365 9.99457L7.42529 9.99359C6.10096 9.95695 4.89787 9.79462 3.97998 9.54437C3.45924 9.40235 3.00083 9.2239 2.66162 9.00531C2.3449 8.80105 1.99975 8.47295 1.99951 8.0014C1.99951 7.5297 2.34485 7.20184 2.66162 6.9975C3.00082 6.77886 3.45918 6.60048 3.97998 6.45844C4.13019 6.41748 4.28885 6.37812 4.45361 6.34222ZM8.50439 6.00726C9.85692 6.04001 11.0867 6.20364 12.021 6.45844C12.5418 6.60051 13.0002 6.77882 13.3394 6.9975C13.656 7.20186 14.0005 7.52988 14.0005 8.0014C14.0003 8.47278 13.656 8.80103 13.3394 9.00531C13.0002 9.22394 12.5417 9.40232 12.021 9.54437C11.8706 9.58539 11.7114 9.62294 11.5464 9.65863C11.2335 9.72604 10.9518 9.47149 10.9683 9.15179C10.9802 8.92168 11.1476 8.72417 11.3726 8.67426C11.5071 8.64445 11.6363 8.61279 11.7583 8.57953C12.2319 8.45031 12.5801 8.30547 12.7974 8.16547C12.9254 8.08263 12.9253 7.92026 12.7974 7.83734C12.5801 7.6973 12.232 7.55253 11.7583 7.42328C10.9347 7.19865 9.81387 7.04436 8.55029 7.00922L8.49658 7.00824C8.22144 7.00417 8.00049 6.77955 8.00049 6.50433C8.00059 6.22632 8.22643 6.00054 8.50439 6.00726ZM8.00049 2.00043C8.47201 2.00068 8.80014 2.34484 9.00439 2.66156C9.22308 3.0008 9.40139 3.45901 9.54346 3.97992C9.58443 4.13018 9.623 4.28869 9.65869 4.45355C9.72599 4.76622 9.47034 5.04793 9.15088 5.03168C8.92087 5.01966 8.72334 4.85222 8.67334 4.62738C8.64352 4.49302 8.61184 4.36445 8.57861 4.24261C8.44937 3.76878 8.3046 3.4209 8.16455 3.20355C8.08171 3.07508 7.91936 3.07524 7.83643 3.20355C7.69634 3.42086 7.55165 3.76869 7.42236 4.24261C7.19477 5.07713 7.03874 6.21632 7.00635 7.50043C6.99935 7.77627 6.77636 8.00015 6.50049 8.00043C6.22437 8.00043 5.99976 7.77646 6.00635 7.50043C6.03885 6.1462 6.20246 4.91521 6.45752 3.97992C6.59961 3.45895 6.77785 3.0008 6.99658 2.66156C7.20092 2.3448 7.52881 2.00044 8.00049 2.00043Z" fill="white"/>
  </svg>
  ```

### Suggested React File Structure
```text
src/
├── styles/
│   └── global.css                # Complete CSS from Section 3
├── data/
│   └── gataData.js               # Navigation, Glance metrics, Workshops, Timetable, Demo Day Agenda, FAQs, Captions
├── components/
│   ├── common/
│   │   ├── ArrowIcon.jsx         # Shared 24x24 diagonal arrow SVG
│   │   ├── BrandMark.jsx         # Reusable GATA 3.0 mark (used in Header & Footer)
│   │   └── SectionLabel.jsx      # Eyebrow label with square dot
│   ├── Header.jsx                # Sticky nav + responsive mobile drawer
│   ├── Hero.jsx                  # Hero section + building image/SVG fallback + color tint & gradients
│   ├── GlanceStrip.jsx           # 4-metric bordered strip
│   ├── AboutSection.jsx          # Light section (#about)
│   ├── WorkshopsSection.jsx      # 5 workshop cards (#journey)
│   ├── InternshipSection.jsx     # Maroon section with 03 watermark & 3 steps (#internship)
│   ├── TimetableSection.jsx      # Horizontal-scroll timetable (#timeline)
│   ├── ShowcaseSection.jsx       # Demo Day agenda table (#showcase)
│   ├── MentorsSection.jsx        # Coming soon mentor placeholder (#mentors)
│   ├── FaqsSection.jsx           # Light section with 9 <details> accordions (#faqs)
│   ├── RegisterSection.jsx       # Container managing registered state -> swaps form for AttendingCard
│   ├── AttendingCard.jsx         # Live 1080x1080 SVG editor, photo cropper, PNG exporter, caption copy
│   └── Footer.jsx                # Footer with dynamic year
├── App.jsx
└── main.jsx
```

---

## 2. Visual Identity & Design System

### Color Palette
- `--maroon: #8b181d` — Primary brand accent, buttons, skewed `3.0` badge, table `<thead>`, hero color-blend overlay, `#internship` background, SVG accents
- `--ink: #191919` — Primary dark background, light-section text, SVG card background
- `--panel: #323232` — Secondary dark surface, even timetable rows, hover surfaces, `#showcase` background, `#mentors` (`rgba(50, 50, 50, 0.3)`), SVG borders & default avatar circle
- `--white: #ffffff` — Primary text on dark sections, background of `.section-light` (`#about` and `#faqs`), hover background for `.btn-maroon`

### Typography
- **Display Font:** `'Barlow Condensed', Impact, Arial Narrow, sans-serif` (weights `500`, `600`, `700`, `800`) — uppercase headings, numbers, brand mark
- **Body / UI Font:** `'DM Sans', system-ui, -apple-system, sans-serif` (weights `400`, `500`, `600`, `700`)
- **SVG Social Card Font:** `Arial, Helvetica, sans-serif` (hardcoded on the `<svg>` `<g>` so client-side PNG export via `XMLSerializer` + `<canvas>` renders consistently without waiting for webfont embedding in SVG blobs).

### Section Theme Cadence (Visual Rhythm)
1. Header: `--ink` (sticky, bottom border `rgba(255,255,255,0.15)`)
2. Hero (`#home`): `--ink` + monochrome architectural background tinted `--maroon`
3. Glance Strip: `--ink` (top & bottom borders `rgba(255,255,255,0.2)`)
4. About (`#about`): **Light** (`--white` bg, `--ink` text)
5. Workshops (`#journey`): `--ink`
6. Internship (`#internship`): **Maroon** (`--maroon` bg, `--white` text)
7. Timetable (`#timeline`): `--ink`
8. Demo Day Showcase (`#showcase`): **Panel** (`--panel` bg, top/bottom borders)
9. Mentors (`#mentors`): **Translucent Panel** (`rgba(50,50,50,0.3)`, bottom border)
10. FAQs (`#faqs`): **Light** (`--white` bg, `--ink` text)
11. Registration (`#register`): `--ink`
12. Footer: `--ink` (top border `rgba(255,255,255,0.2)`)

---

## 3. Complete Verbatim CSS Specification

Copy this CSS directly into `src/styles/global.css`. Every pixel, `rem`, opacity, transition, and breakpoint matches `index.html` identically:

```css
:root {
  --maroon: #8b181d;
  --ink: #191919;
  --panel: #323232;
  --white: #ffffff;
  --font-sans: 'DM Sans', system-ui, -apple-system, sans-serif;
  --font-display: 'Barlow Condensed', Impact, Arial Narrow, sans-serif;
}

*, *::before, *::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 110px;
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}

body {
  margin: 0;
  background: var(--ink);
  color: var(--white);
  font-family: var(--font-sans);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

a {
  color: inherit;
  text-decoration: none;
}

button, a, input, textarea {
  -webkit-tap-highlight-color: transparent;
  font-family: inherit;
  color: inherit;
}

button, summary {
  cursor: pointer;
}

:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 5px;
}

::selection {
  background: var(--maroon);
  color: #ffffff;
}

h1, h2, h3, p {
  margin: 0;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.container {
  max-width: 1440px;
  margin: 0 auto;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
}

@media (min-width: 1024px) {
  .container {
    padding-left: 3rem;
    padding-right: 3rem;
  }
}

.skip-link {
  position: absolute;
  top: -5rem;
  left: 1.25rem;
  z-index: 50;
  background: var(--white);
  color: var(--ink);
  padding: 1rem;
  font-size: 0.875rem;
  font-weight: 600;
}

.skip-link:focus {
  top: 1rem;
}

/* Brand Mark */
.mark {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.mark-logo {
  position: relative;
  font-family: var(--font-display);
  font-size: 32px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -2px;
}

.mark-badge {
  display: inline-block;
  margin-left: 0.25rem;
  transform: skewX(-6deg);
  background: var(--maroon);
  padding: 0.25rem 0.375rem;
  font-size: 22px;
  letter-spacing: -1px;
}

.mark-bar {
  display: block;
  margin-top: 0.25rem;
  height: 3px;
  width: 3rem;
  background: var(--maroon);
}

.mark-sub {
  display: none;
  max-width: 10rem;
  border-left: 1px solid rgba(255, 255, 255, 0.2);
  padding-left: 0.75rem;
  font-size: 0.75rem;
  line-height: 1.4;
}

@media (min-width: 640px) {
  .mark-logo { font-size: 38px; }
  .mark-badge { font-size: 27px; }
  .mark-sub { display: block; }
}

/* Header */
.site-header {
  position: sticky;
  top: 0;
  z-index: 30;
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
  background: var(--ink);
}

.header-inner {
  display: flex;
  min-height: 6rem;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding-left: 1rem;
  padding-right: 1rem;
  max-width: 1440px;
  margin: 0 auto;
}

@media (min-width: 640px) {
  .header-inner {
    gap: 1.25rem;
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
}

@media (min-width: 1024px) {
  .header-inner {
    padding-left: 3rem;
    padding-right: 3rem;
  }
}

.main-nav {
  display: none;
  align-items: center;
  gap: 1.5rem;
}

.main-nav a {
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  font-size: 0.875rem;
  transition: text-decoration 0.15s;
}

.main-nav a:hover {
  text-decoration: underline;
  text-underline-offset: 8px;
}

@media (min-width: 1280px) {
  .main-nav { display: flex; }
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

@media (min-width: 640px) {
  .header-actions { gap: 0.75rem; }
}

.header-cta {
  display: inline-flex;
  min-height: 3rem;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: var(--maroon);
  padding: 0 0.75rem;
  font-size: 0.875rem;
  font-weight: 600;
  transition: background-color 0.15s, color 0.15s;
}

.header-cta:hover {
  background: var(--white);
  color: var(--maroon);
}

@media (min-width: 640px) {
  .header-cta {
    gap: 1.75rem;
    padding: 0 1.5rem;
  }
}

.menu-toggle {
  display: flex;
  height: 2.75rem;
  width: 2.75rem;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: transparent;
  font-size: 1.25rem;
}

@media (min-width: 1280px) {
  .menu-toggle { display: none; }
}

.mobile-nav {
  display: none;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  padding: 1rem 1.5rem;
}

.mobile-nav.open {
  display: grid;
}

@media (min-width: 640px) {
  .mobile-nav.open {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 1280px) {
  .mobile-nav.open { display: none; }
}

.mobile-nav a {
  display: flex;
  min-height: 3rem;
  align-items: center;
  font-size: 0.875rem;
}

/* Shared UI primitives */
.icon-arrow {
  width: 1.25rem;
  height: 1.25rem;
  flex-shrink: 0;
}

.section-label {
  margin-bottom: 1.25rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: var(--maroon);
}

.section-label.light {
  color: var(--white);
}

.section-label-dot {
  width: 0.375rem;
  height: 0.375rem;
  background: currentColor;
  display: inline-block;
}

.display-heading {
  font-family: var(--font-display);
  font-size: 3rem;
  font-weight: 600;
  text-transform: uppercase;
  line-height: 0.98;
  letter-spacing: -0.02em;
}

@media (min-width: 768px) {
  .display-heading { font-size: 3.75rem; }
}

.btn {
  display: inline-flex;
  min-height: 3rem;
  align-items: center;
  justify-content: center;
  gap: 1.75rem;
  padding: 0 1.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  transition: background-color 0.15s, color 0.15s, border-color 0.15s;
  border: 0;
}

.btn-maroon {
  background: var(--maroon);
  color: var(--white);
}

.btn-maroon:hover {
  background: var(--white);
  color: var(--maroon);
}

.btn-outline {
  border: 1px solid rgba(255, 255, 255, 0.4);
  background: transparent;
  color: var(--white);
}

.btn-outline:hover {
  background: var(--panel);
}

/* Hero */
.hero {
  position: relative;
  isolation: isolate;
  margin: 0 auto;
  min-height: 780px;
  max-width: 1600px;
}

@media (min-width: 1024px) {
  .hero { min-height: 820px; }
}

.hero-media {
  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;
  z-index: -20;
  width: 100%;
  overflow: hidden;
}

@media (min-width: 768px) {
  .hero-media { width: 74%; }
}

.hero-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 40%;
  filter: grayscale(1) contrast(1.25);
}

@media (min-width: 768px) {
  .hero-img {
    object-fit: contain;
    object-position: right center;
  }
}

.hero-fallback-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  color: rgba(255, 255, 255, 0.25);
}

.hero-tint {
  position: absolute;
  inset: 0;
  background: var(--maroon);
  mix-blend-mode: color;
}

.hero-grad-x {
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, var(--ink), rgba(25, 25, 25, 0.5), transparent);
}

@media (min-width: 768px) {
  .hero-grad-x {
    background: linear-gradient(to right, var(--ink), rgba(25, 25, 25, 0.1), transparent);
  }
}

.hero-grad-y {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, var(--ink), transparent, rgba(25, 25, 25, 0.1));
}

.hero-content {
  padding-top: 3.5rem;
  padding-bottom: 4rem;
}

@media (min-width: 1024px) {
  .hero-content { padding-top: 4.5rem; }
}

.hero-eyebrow {
  margin-bottom: 2.5rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.19em;
}

.hero-eyebrow-dot {
  width: 0.5rem;
  height: 0.5rem;
  background: var(--maroon);
  display: inline-block;
}

.edition-badge {
  margin-left: 0.5rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 0.375rem 0.625rem;
}

.hero-text-col {
  max-width: 750px;
}

.hero-title {
  font-family: var(--font-display);
  font-size: 3.75rem;
  font-weight: 600;
  text-transform: uppercase;
  line-height: 0.9;
  letter-spacing: -0.025em;
}

@media (min-width: 640px) {
  .hero-title { font-size: 6rem; }
}

@media (min-width: 1024px) {
  .hero-title { font-size: 110px; }
}

.hero-subtitle {
  margin-top: 1.75rem;
  font-size: 1.125rem;
  font-weight: 600;
}

@media (min-width: 768px) {
  .hero-subtitle { font-size: 1.25rem; }
}

.hero-tagline {
  margin-top: 1rem;
  font-weight: 600;
}

.hero-desc {
  margin-top: 0.75rem;
  max-width: 450px;
  font-size: 0.875rem;
  line-height: 1.75rem;
}

.hero-meta {
  margin-top: 1rem;
  font-size: 0.875rem;
  line-height: 1.75rem;
}

.hero-buttons {
  margin-top: 2rem;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.hero-note {
  margin-top: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  letter-spacing: 0.025em;
}

.hero-note-dot {
  width: 0.25rem;
  height: 0.25rem;
  background: var(--white);
  display: inline-block;
}

.hero-corner {
  position: absolute;
  bottom: 1.75rem;
  right: 2rem;
  display: none;
  text-align: right;
}

@media (min-width: 768px) {
  .hero-corner { display: block; }
}

@media (min-width: 1024px) {
  .hero-corner { right: 3rem; }
}

.hero-corner-title {
  font-family: var(--font-display);
  font-size: 1.875rem;
  font-weight: 600;
}

.hero-corner-sub {
  margin-top: 0.5rem;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.25em;
}

/* Glance Strip */
.glance-strip {
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.glance-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

@media (min-width: 1024px) {
  .glance-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}

.glance-item {
  display: flex;
  gap: 1rem;
  padding: 1.75rem 1rem 1.75rem 0;
}

@media (min-width: 1024px) {
  .glance-item {
    border-right: 1px solid rgba(255, 255, 255, 0.15);
    padding-left: 1.5rem;
  }
  .glance-item:first-child { padding-left: 0; }
  .glance-item:last-child { border-right: 0; }
}

.glance-num {
  padding-top: 0.25rem;
  font-size: 0.75rem;
}

.glance-val {
  font-family: var(--font-display);
  font-size: 1.875rem;
  font-weight: 500;
  text-transform: uppercase;
  line-height: 1.1;
}

.glance-desc {
  margin-top: 0.25rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
}

/* About (Light Section) */
.section-light {
  background: var(--white);
  color: var(--ink);
}

.about-grid {
  display: grid;
  gap: 3rem;
  padding-top: 5rem;
  padding-bottom: 5rem;
}

@media (min-width: 1024px) {
  .about-grid {
    grid-template-columns: 1fr 1fr;
    padding-top: 6rem;
    padding-bottom: 6rem;
  }
}

.about-body {
  padding-top: 0.5rem;
}

.about-copy {
  font-size: 1rem;
  line-height: 2rem;
}

.about-footer {
  margin-top: 1.75rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid rgba(50, 50, 50, 0.2);
  padding-top: 1.5rem;
}

.circle-arrow {
  display: flex;
  height: 3rem;
  width: 3rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  border: 1px solid rgba(50, 50, 50, 0.3);
  transition: background-color 0.15s, color 0.15s;
}

.circle-arrow:hover {
  background: var(--ink);
  color: var(--white);
}

/* Journey / Workshops */
.journey-section {
  padding-top: 5rem;
  padding-bottom: 5rem;
}

@media (min-width: 1024px) {
  .journey-section {
    padding-top: 6rem;
    padding-bottom: 6rem;
  }
}

.journey-head {
  margin-bottom: 3rem;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
}

.journey-sub {
  max-width: 20rem;
  font-size: 0.875rem;
  line-height: 1.75rem;
}

.workshops-grid {
  display: grid;
  gap: 1rem;
}

@media (min-width: 640px) {
  .workshops-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (min-width: 1280px) {
  .workshops-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); }
}

.workshop-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 18rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 1.5rem;
  transition: border-color 0.15s, background-color 0.15s;
}

.workshop-card:hover {
  border-color: rgba(255, 255, 255, 0.6);
  background: var(--panel);
}

.workshop-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.workshop-num {
  font-family: var(--font-display);
  font-size: 3.75rem;
  font-weight: 500;
  line-height: 1;
}

.workshop-date {
  margin-top: 1.75rem;
  font-size: 0.875rem;
}

.workshop-title {
  margin-top: 0.75rem;
  font-family: var(--font-display);
  font-size: 1.875rem;
  font-weight: 500;
  text-transform: uppercase;
  line-height: 1.1;
}

.workshop-track {
  margin-top: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
}

.workshop-focus {
  margin-top: 0.75rem;
  font-size: 0.875rem;
  line-height: 1.5rem;
  flex: 1;
}

.workshop-time {
  margin-top: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  padding-top: 1rem;
  font-size: 0.75rem;
  letter-spacing: 0.025em;
}

/* Internship (Maroon Section) */
.internship-section {
  position: relative;
  overflow: hidden;
  background: var(--maroon);
  padding-top: 5rem;
  padding-bottom: 5rem;
}

@media (min-width: 1024px) {
  .internship-section {
    padding-top: 6rem;
    padding-bottom: 6rem;
  }
}

.watermark-03 {
  pointer-events: none;
  position: absolute;
  right: -1rem;
  top: 0;
  font-family: var(--font-display);
  font-size: 340px;
  font-weight: 700;
  line-height: 1;
  color: rgba(255, 255, 255, 0.05);
  user-select: none;
}

.internship-grid {
  display: grid;
  gap: 2.5rem;
}

@media (min-width: 1024px) {
  .internship-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

.internship-steps {
  margin-top: 3.5rem;
  display: grid;
  gap: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.3);
  padding-top: 2rem;
}

@media (min-width: 768px) {
  .internship-steps { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

.step-item {
  display: flex;
  gap: 1.25rem;
}

.step-num {
  padding-top: 0.5rem;
  font-size: 0.75rem;
}

.step-title {
  font-family: var(--font-display);
  font-size: 1.875rem;
  text-transform: uppercase;
  font-weight: 600;
  line-height: 1.1;
}

.step-desc {
  margin-top: 0.5rem;
  max-width: 18rem;
  font-size: 0.875rem;
  line-height: 1.5rem;
}

/* Timetable */
.timeline-section {
  scroll-margin-top: 6rem;
  padding-top: 5rem;
  padding-bottom: 5rem;
}

@media (min-width: 1024px) {
  .timeline-section {
    padding-top: 6rem;
    padding-bottom: 6rem;
  }
}

.scroll-hint {
  margin-top: 1rem;
  font-size: 0.875rem;
}

@media (min-width: 768px) {
  .scroll-hint { display: none; }
}

.table-wrap {
  margin-top: 1.25rem;
  overflow-x: auto;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.timetable {
  width: 100%;
  min-width: 720px;
  border-collapse: collapse;
  text-align: left;
  font-size: 0.875rem;
  line-height: 1.5rem;
}

.timetable thead {
  background: var(--maroon);
}

.timetable th, .timetable td {
  padding: 1rem;
  vertical-align: top;
}

.timetable thead th {
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
}

.timetable tbody tr {
  border-top: 1px solid rgba(255, 255, 255, 0.25);
}

.timetable tbody tr:nth-child(even) {
  background: var(--panel);
}

.nowrap {
  white-space: nowrap;
}

/* Showcase */
.showcase-section {
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  background: var(--panel);
  padding-top: 5rem;
  padding-bottom: 5rem;
}

.showcase-grid {
  display: grid;
  gap: 2.5rem;
}

@media (min-width: 1024px) {
  .showcase-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

.agenda-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 0.875rem;
  line-height: 1.5rem;
}

.agenda-table caption {
  margin-bottom: 0.75rem;
  text-align: left;
  font-size: 1.125rem;
  font-weight: 600;
}

.agenda-table thead {
  background: var(--maroon);
}

.agenda-table th, .agenda-table td {
  padding: 0.75rem;
  vertical-align: top;
}

.agenda-table tbody tr {
  border-bottom: 1px solid rgba(255, 255, 255, 0.25);
}

/* Mentors */
.mentors-section {
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(50, 50, 50, 0.3);
  padding-top: 5rem;
  padding-bottom: 5rem;
}

.mentors-head {
  display: grid;
  align-items: end;
  gap: 2.5rem;
}

@media (min-width: 1024px) {
  .mentors-head { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

.mentors-soon {
  margin-top: 2.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: 1.5rem;
  font-size: 0.875rem;
}

.circle-arrow-dark {
  display: flex;
  height: 2.75rem;
  width: 2.75rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

/* FAQs */
.faqs-grid {
  display: grid;
  gap: 3rem;
  padding-top: 5rem;
  padding-bottom: 5rem;
}

@media (min-width: 1024px) {
  .faqs-grid {
    grid-template-columns: 0.8fr 1.2fr;
    padding-top: 6rem;
    padding-bottom: 6rem;
  }
}

.faq-link {
  margin-top: 1.75rem;
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 1rem;
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.faq-item {
  border-bottom: 1px solid rgba(50, 50, 50, 0.25);
  padding-top: 1.25rem;
  padding-bottom: 1.25rem;
}

.faq-item:first-child {
  padding-top: 0;
}

.faq-item summary {
  display: flex;
  min-height: 2.75rem;
  list-style: none;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  font-size: 1rem;
  font-weight: 600;
}

.faq-item summary::-webkit-details-marker {
  display: none;
}

.faq-plus {
  font-size: 1.5rem;
  font-weight: 400;
  transition: transform 0.15s;
  line-height: 1;
}

.faq-item[open] .faq-plus {
  transform: rotate(45deg);
}

.faq-answer {
  margin-top: 0.75rem;
  padding-right: 1.75rem;
  font-size: 0.875rem;
  line-height: 1.75rem;
  color: var(--panel);
}

/* Registration & Attending Card */
.register-section {
  display: grid;
  gap: 3.5rem;
  padding-top: 5rem;
  padding-bottom: 5rem;
}

@media (min-width: 1024px) {
  .register-section {
    grid-template-columns: 0.85fr 1.15fr;
    padding-top: 6rem;
    padding-bottom: 6rem;
  }
}

.register-heading {
  font-family: var(--font-display);
  font-size: 3rem;
  font-weight: 600;
  text-transform: uppercase;
  line-height: 0.98;
  letter-spacing: -0.02em;
}

@media (min-width: 768px) {
  .register-heading { font-size: 4.5rem; }
}

.register-meta {
  margin-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: 1.5rem;
  font-size: 0.875rem;
}

.reg-form {
  display: grid;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .reg-form { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sm-span-2 { grid-column: span 2 / span 2; }
}

.field-label {
  display: block;
  font-size: 0.875rem;
}

.field-input, .field-textarea {
  margin-top: 0.5rem;
  width: 100%;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: transparent;
  color: var(--white);
  font-size: 1rem;
}

.field-input {
  min-height: 3rem;
  padding: 0 0.75rem;
}

.field-textarea {
  padding: 0.75rem;
  resize: vertical;
}

.field-input:focus, .field-textarea:focus {
  border-color: var(--white);
  outline: 1px solid var(--white);
  outline-offset: 0;
}

.check-label {
  display: flex;
  min-height: 2.75rem;
  align-items: flex-start;
  gap: 0.75rem;
  font-size: 0.875rem;
  line-height: 1.5rem;
  cursor: pointer;
}

.check-label input {
  margin-top: 0.375rem;
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
  accent-color: var(--maroon);
}

.alert-box {
  border: 1px solid var(--white);
  padding: 0.75rem;
  font-size: 0.875rem;
}

.success-box {
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 1.5rem;
}

.attending-wrap {
  margin-top: 2rem;
  min-width: 0;
}

.card-preview-box {
  margin-top: 1.5rem;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.25);
}

.card-preview-box svg {
  display: block;
  width: 100%;
  height: auto;
}

.control-btn {
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: transparent;
  padding: 0 1rem;
  font-size: 0.875rem;
  font-weight: 600;
  transition: background-color 0.15s, color 0.15s;
}

.control-btn:hover {
  background: var(--white);
  color: var(--ink);
}

.control-btn.active {
  background: var(--white);
  color: var(--ink);
}

.control-btn.primary {
  border-color: var(--maroon);
  background: var(--maroon);
  color: var(--white);
}

.control-btn.primary:hover {
  background: var(--white);
  color: var(--maroon);
  border-color: var(--white);
}

.card-actions-grid {
  margin-top: 1.5rem;
  display: grid;
  gap: 0.75rem;
}

@media (min-width: 640px) {
  .card-actions-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

/* Footer */
.site-footer {
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

.footer-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  padding-top: 2.5rem;
  padding-bottom: 2.5rem;
}

.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  padding-top: 1.5rem;
  padding-bottom: 1.5rem;
  font-size: 0.75rem;
}

.hidden {
  display: none !important;
}
```

---

## 4. Shared Components & Primitives

### 4.1 `ArrowIcon`
Used in CTA buttons, workshop cards, `.circle-arrow`, `.circle-arrow-dark`, `.faq-link`, and footer link:
```jsx
<svg className="icon-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
  <path d="M5 19 19 5M5 5h14v14" />
</svg>
```

### 4.2 `BrandMark`
Used in both `<header>` (`aria-label="GATA 3.0 home"`) and `<footer>` (`aria-label="Back to top"`):
```jsx
<a href="#" aria-label={ariaLabel} className="mark">
  <span className="mark-logo">
    GATA<span className="mark-badge">3.0</span>
    <span className="mark-bar"></span>
  </span>
  <span className="mark-sub">
    GU TECH AI Talent<br />Accelerator and Internship
  </span>
</a>
```

### 4.3 `SectionLabel`
- On light sections (`#about`, `#faqs`): `className="section-label"` (text is `--maroon`).
- On dark or maroon sections (`#journey`, `#internship`, `#timeline`, `#showcase`, `#mentors`, `#register`): `className="section-label light"` (text is `--white`).
```jsx
<p className={light ? "section-label light" : "section-label"}>
  <span className="section-label-dot"></span>
  {text}
</p>
```

---

## 5. Exact Section-by-Section Content, Structure & Inline Styles

### 5.0 Skip Link & Sticky Header (`<header className="site-header">`)
1. **Skip Link** (first child of app/body): `<a href="#about" className="skip-link">Skip to content</a>`
2. **Header Inner** (`.header-inner`):
   - `BrandMark` (`aria-label="GATA 3.0 home"`)
   - Desktop `<nav aria-label="Main navigation" className="main-nav">` with 6 links:
     - `Home` -> `#home`
     - `About` -> `#about`
     - `Workshops` -> `#journey`
     - `Internship` -> `#internship`
     - `Timetable` -> `#timeline`
     - `FAQs` -> `#faqs`
   - `.header-actions`:
     - `<a href="#register" className="header-cta">Register now <ArrowIcon /></a>`
     - `<button type="button" id="menu-toggle" className="menu-toggle" aria-label="Toggle navigation" aria-expanded={isMenuOpen}>{isMenuOpen ? '×' : '☰'}</button>`
3. **Mobile Drawer** (`<nav id="mobile-nav" aria-label="Mobile navigation" className={isMenuOpen ? "mobile-nav open" : "mobile-nav"}>`):
   - Same 6 links. Clicking any link closes the mobile drawer (`setIsMenuOpen(false)`).

---

### 5.1 Hero (`<section id="home" className="hero">`)
- **Background Layer (`.hero-media`):**
  1. `<img id="hero-img" src="..." alt="Architectural line drawing of the GU TECH building" className="hero-img" />`
     - *Note on image source:* Original `index.html` embeds a `1,813,562`-char PNG data URI (`#hero-img`). For React, either extract that PNG from `index.html` line 1336 into `public/hero-building.png` (or `src/assets/hero-building.png`) or trigger `onError` to reveal the SVG fallback.
     - On `onError`, hide `<img>` and render `#hero-fallback`:
       ```jsx
       <svg id="hero-fallback" viewBox="0 0 300 400" role="img" aria-label="Architectural line drawing of the GU TECH building" className="hero-fallback-svg">
         <path d="M40 350V90L150 20l110 70v260L150 390ZM150 20v370M40 90l110 65 110-65M40 180l110 65 110-65M40 270l110 65 110-65" fill="none" stroke="currentColor" />
       </svg>
       ```
  2. `<div className="hero-tint"></div>`
  3. `<div className="hero-grad-x"></div>`
  4. `<div className="hero-grad-y"></div>`
- **Foreground Layer (`.container.hero-content`):**
  - `.hero-eyebrow`:
    - `<span className="hero-eyebrow-dot"></span>`
    - `An initiative by GU TECH`
    - `<span className="edition-badge">Edition 03</span>`
  - `.hero-text-col`:
    - `h1.hero-title`: `GU TECH presents` `<br />` `GATA 3.0`
    - `h2.hero-subtitle`: `GU TECH AI Talent Accelerator & Internship Program`
    - `p.hero-tagline`: `Learn. Experiment. Build. Showcase.`
    - `p.hero-desc`: `Four days of hands-on technology workshops. One final showcase. Demonstrate your skills, explore emerging technologies, and take the next step towards an internship.`
    - `p.hero-meta`: `<strong>December 21–24 & December 26, 2026</strong><br />GU TECH Campus, Korangi, Karachi`
    - `.hero-buttons`:
      - `<a href="#register" className="btn btn-maroon">Register now <ArrowIcon /></a>`
      - `<a href="#journey" className="btn btn-outline">Explore the program <span aria-hidden="true">↓</span></a>`
    - `p.hero-note`: `<span className="hero-note-dot"></span> Internship opportunity for top performers. Not guaranteed.`
- **Corner Callout (`.hero-corner`):**
  - `p.hero-corner-title`: `BUILT FOR WHAT’S NEXT.`
  - `p.hero-corner-sub`: `GU TECH · GATA 3.0`

---

### 5.2 Program At a Glance (`<section aria-label="Program at a glance" className="glance-strip">`)
Inside `.container.glance-grid`, 4 `.glance-item` blocks:
| `.glance-num` | `.glance-val` | `.glance-desc` |
| :--- | :--- | :--- |
| `01` | `4 days` | `Hands-on technical workshops` |
| `02` | `9 AM — 1 PM` | `On each program day` |
| `03` | `1 showcase` | `Present your final project` |
| `04` | `GU TECH` | `December 21–24 & December 26, 2026` |

---

### 5.3 About (`<section id="about" className="section-light">`)
Inside `.container.about-grid`:
- **Left Column:**
  - `SectionLabel`: `01 / The opportunity` (dark/maroon variant)
  - `h2.display-heading`: `Not just a workshop.<br />A starting point.`
- **Right Column (`.about-body`):**
  - `p.about-copy`: `The GU TECH AI Talent Accelerator and Internship Program brings students together for four days of structured, mentor-led technical learning. Explore practical technologies, strengthen your technical foundation, and demonstrate what you can do. This is more than attending workshops. It is a platform to learn, participate, and show your potential.`
  - `.about-footer`:
    - `<span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Learn with purpose. Build your potential.</span>`
    - `<a href="#journey" aria-label="Explore the learning journey" className="circle-arrow"><ArrowIcon /></a>`

---

### 5.4 Workshops / Learning Journey (`<section id="journey" className="container journey-section">`)
- **Header (`.journey-head`):**
  - Left: `SectionLabel` (`light`): `02 / Your learning journey` + `h2.display-heading`: `Four workshops.<br />One final showcase.`
  - Right (`p.journey-sub`): `Explore emerging technologies, experiment with new tools, build practical projects, and showcase your work.`
- **Grid (`.workshops-grid`):** 5 `<article className="workshop-card">` cards, each containing `.workshop-top` (`.workshop-num` + `<ArrowIcon />`), `.workshop-date`, `h3.workshop-title`, `.workshop-track`, `.workshop-focus`, `.workshop-time`:

| Num | Date | Title | Track | Focus | Time |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `01` | `Monday, Dec 21` | `CyberShield` | `Cybersecurity & Digital Resilience` | `Cybersecurity fundamentals, Cyber Escape Room, and a 30-minute discussion about student challenges.` | `09:00 AM — 01:00 PM` |
| `02` | `Tuesday, Dec 22` | `Code to Care` | `Python & Applied AI in Healthcare` | `Python foundations, healthcare AI, a clinic chatbot concept, and guided AI video creation.` | `09:00 AM — 01:00 PM` |
| `03` | `Wednesday, Dec 23` | `DesignLab` | `Design Thinking & UI/UX Prototyping` | `Design thinking, Figma fundamentals, and hands-on app prototyping.` | `09:00 AM — 01:00 PM` |
| `04` | `Thursday, Dec 24` | `Build with AI` | `Vibe Coding & Agentic AI` | `AI-assisted development, agentic workflows, and building functional applications.` | `09:00 AM — 01:00 PM` |
| `05` | `Saturday, Dec 26` | `GATA Demo Day` | `Final Project Showcase & Closing Ceremony` | `Project presentations, mentor feedback, internship shortlist announcement, awards, and certificates.` | `09:00 AM — 01:00 PM` |

---

### 5.5 Internship (`<section id="internship" className="internship-section">`)
- Decorative watermark: `<div aria-hidden="true" className="watermark-03">03</div>`
- Content wrapper: `<div className="container" style={{ position: 'relative' }}>`
  - `SectionLabel` (`light`): `03 / Beyond the four days`
  - `.internship-grid`:
    - `h2.display-heading`: `Your potential.<br />A bigger opportunity.`
    - Right column `<div>`:
      - `<p style={{ fontSize: '1rem', lineHeight: '2rem' }}>Your GATA journey could lead to an internship at GU TECH. Participants who demonstrate outstanding performance may be considered for an opportunity to work under program mentors.</p>`
      - `<p style={{ marginTop: '1rem', fontSize: '0.875rem', lineHeight: '1.5rem' }}>Selection is conditional and performance-based. Slots, evaluation criteria, duration and terms are awaiting organizer confirmation.</p>`
  - `.internship-steps` (3 `.step-item`s with `.step-num`, `h3.step-title`, `p.step-desc`):
    - `01` | `Participate` | `Attend the four-day technical workshop program.`
    - `02` | `Demonstrate` | `Show your understanding, engagement and technical ability.`
    - `03` | `Stand out` | `Top performers may be considered for an internship opportunity.`

---

### 5.6 Timetable (`<section id="timeline" className="container timeline-section">`)
- `SectionLabel` (`light`): `04 / Official schedule`
- `h2#timetable-title.display-heading`: `Workshop timetable`
- `<p style={{ marginTop: '1rem', fontSize: '0.875rem', lineHeight: '1.75rem' }}>December 21–24 & December 26, 2026 · GU TECH Campus, Korangi, Karachi</p>`
- `<p className="scroll-hint">Scroll the table sideways to see all columns.</p>`
- Scrollable container: `<div role="region" aria-labelledby="timetable-title" tabIndex={0} className="table-wrap">`
  - `<table className="timetable">`
  - `<caption className="sr-only">GATA 3.0 official workshop schedule, December 2026</caption>`
  - `<thead>`: `Date` | `Time` | `Workshop track` | `Speaker` | `Key focus` (`<th scope="col">`)
  - `<tbody>` (5 rows; first cell is `<th scope="row" className="nowrap">`, time cell has `className="nowrap"`):

| Date | Time | Workshop track | Speaker | Key focus |
| :--- | :--- | :--- | :--- | :--- |
| `Monday, Dec 21` | `9 AM–1 PM` | **CyberShield**`<br />`Cybersecurity & Digital Resilience | `Industry Cybersecurity Expert` | `Cybersecurity fundamentals, Cyber Escape Room, and a 30-minute discussion about student challenges.` |
| `Tuesday, Dec 22` | `9 AM–1 PM` | **Code to Care**`<br />`Python & Applied AI in Healthcare | `Sir Shehzad` | `Python foundations, healthcare AI, a clinic chatbot concept, and guided AI video creation.` |
| `Wednesday, Dec 23` | `9 AM–1 PM` | **DesignLab**`<br />`Design Thinking & UI/UX Prototyping | `Sir Rauf` | `Design thinking, Figma fundamentals, and hands-on app prototyping.` |
| `Thursday, Dec 24` | `9 AM–1 PM` | **Build with AI**`<br />`Vibe Coding & Agentic AI` | `Industry Experts` | `AI-assisted development, agentic workflows, and building functional applications.` |
| `Saturday, Dec 26` | `9 AM–1 PM` | **GATA Demo Day**`<br />`Final Project Showcase & Closing Ceremony | `Program Mentors, Evaluators & Guest Speakers` | `Project presentations, mentor feedback, internship shortlist announcement, awards, and certificates.` |

- Note below table: `<p style={{ marginTop: '1.25rem', fontSize: '0.875rem', lineHeight: '1.75rem' }}>Friday, December 25 is reserved for project preparation. Room details will be shared with registered participants before the program.</p>`

---

### 5.7 Demo Day Showcase (`<section id="showcase" className="showcase-section">`)
Inside `.container.showcase-grid`:
- **Left Column:**
  - `SectionLabel` (`light`): `GATA Demo Day · December 26`
  - `h2.display-heading`: `Turn what you learn into something real.`
  - `<p style={{ marginTop: '1.5rem', fontSize: '0.875rem', lineHeight: '1.75rem' }}>Present your final project to mentors and evaluators, receive feedback, and demonstrate your creativity, technical understanding, problem-solving, and individual contribution.</p>`
- **Right Column (`<table className="agenda-table">`):**
  - `<caption>Saturday showcase agenda</caption>`
  - `<thead>`: `Time` | `Activity` (`<th scope="col">`)
  - `<tbody>` (`<th scope="row">` for time):

| Time | Activity |
| :--- | :--- |
| `9:00–9:15 AM` | `Welcome and opening remarks` |
| `9:15–11:15 AM` | `Final project presentations and demonstrations` |
| `11:15–11:45 AM` | `Guest talk and mentor feedback` |
| `11:45 AM–12:00 PM` | `Student reflection and feedback` |
| `12:00–12:20 PM` | `Winners and internship shortlist announcement` |
| `12:20–1:00 PM` | `Certificate distribution, group photographs, and closing` |

---

### 5.8 Mentors (`<section id="mentors" className="mentors-section">`)
Inside `.container`:
- `SectionLabel` (`light`): `05 / People behind the progress`
- `.mentors-head`:
  - `h2.display-heading`: `Learn with guidance.<br />Grow with confidence.`
  - `<p style={{ fontSize: '0.875rem', lineHeight: '1.75rem' }}>Our program mentors will guide the learning experience. Approved mentor names, expertise and biographies will be announced here.</p>`
- `.mentors-soon`:
  - `<span className="circle-arrow-dark"><ArrowIcon /></span>`
  - `<p>The people who’ll help you go further. <strong>Coming soon.</strong></p>`

---

### 5.9 FAQs (`<section id="faqs" className="section-light">`)
Inside `.container.faqs-grid`:
- **Left Column:**
  - `SectionLabel` (dark/maroon): `06 / Good to know`
  - `h2.display-heading`: `Big questions.<br />Clear answers.`
  - `<a href="https://www.gutech.edu.pk/" target="_blank" rel="noreferrer" className="faq-link">Visit GU TECH <ArrowIcon /></a>`
- **Right Column:** 9 `<details className="faq-item">` accordions. Each `<summary>` renders `{question}<span className="faq-plus" aria-hidden="true">+</span>`, followed by `<p className="faq-answer">{answer}</p>`:

1. **What is GATA 3.0?**
   GATA 3.0 is the GU TECH AI Talent Accelerator and Internship Program, a four-day technical workshop experience with mentor-led sessions on different technical topics.
2. **When and where will the sessions take place?**
   Sessions run from 9:00 AM to 1:00 PM on each of the four workshop days (December 21–24, 2026) and on GATA Demo Day (December 26, 2026) at GU TECH Campus, Korangi, Karachi.
3. **What will I learn?**
   Each day focuses on practical technical skills: CyberShield (Cybersecurity & Digital Resilience), Code to Care (Python & Applied AI in Healthcare), DesignLab (Design Thinking & UI/UX Prototyping), and Build with AI (Vibe Coding & Agentic AI), culminating in GATA Demo Day.
4. **Who can apply? Do I need AI experience?**
   Eligibility, university or semester requirements, and expected programming or AI experience are awaiting organizer confirmation. Registering interest does not establish eligibility or admission.
5. **Is there a fee or a certificate?**
   Participation fees, certificate details, and attendance or completion requirements are finalized by the organizers. Certificate distribution takes place during the Saturday Demo Day closing ceremony.
6. **Does participation guarantee an internship?**
   No. Completing the workshops does not guarantee an internship. Selected top-performing participants may be considered for an internship at GU TECH under program mentors.
7. **How are internship candidates selected?**
   Consideration is performance-based. The approved evaluation criteria, selection authority, number of slots, duration and terms will be shared after confirmation.
8. **How do I register and what happens to my details?**
   Use the interest form below. Your response is intended for the program registration system for authorized organizers. A successful submission records interest only, not admission.
9. **Who can I contact for help?**
   Approved program contact details will be published here. You can also visit the official GU TECH website for university information.

---

### 5.10 Registration & Share Card (`<section id="register" className="container register-section">`)
- **Left Column (`<div>`):**
  - `SectionLabel` (`light`): `07 / Registration`
  - `h2.register-heading`: `Ready to be part of GATA 3.0?`
  - `<p style={{ marginTop: '2rem', maxWidth: '20rem', fontSize: '0.875rem', lineHeight: '1.75rem' }}>Explore technology, build practical skills, learn from mentors, and showcase your potential. Submitting the form does not confirm admission.</p>`
  - `.register-meta`:
    - `<p>December 21–24 & December 26, 2026 · 9:00 AM–1:00 PM</p>`
    - `<p style={{ marginTop: '0.75rem' }}>GU TECH Campus, Korangi, Karachi</p>`

- **Right Column (`<div style={{ minWidth: 0 }}>`):**
  Conditionally toggles between the Registration Form (`!submitted`) and Post-Registration Success + Attending Card Generator (`submitted`).

#### A. Registration Form (`<form id="reg-form" className="reg-form" noValidate>`)
| Label Text | `name` | Element / `type` | Attributes | Class |
| :--- | :--- | :--- | :--- | :--- |
| `Full name *` | `fullName` | `<input type="text">` | `required`, `maxLength={120}` | `field-input` |
| `Email address *` | `email` | `<input type="email">` | `required`, `maxLength={160}` | `field-input` |
| `Phone / WhatsApp` | `phone` | `<input type="tel">` | `maxLength={30}` | `field-input` |
| `University / institution` | `institution` | `<input type="text">` | `maxLength={160}` | `field-input` |
| `Program / degree & semester` | `degree` | `<input type="text">` | `maxLength={160}` | `field-input` (label has `sm-span-2`) |
| `Relevant technical background (optional)` | `background` | `<textarea>` | `maxLength={1500}`, `rows={2}` | `field-textarea` (label has `sm-span-2`) |
| `Why would you like to participate? (optional)` | `motivation` | `<textarea>` | `maxLength={1500}`, `rows={2}` | `field-textarea` (label has `sm-span-2`) |
| `Leave blank` *(honeypot)* | `website` | `<input>` | `tabIndex={-1}`, `autoComplete="off"` | label has `className="hidden" aria-hidden="true"` |
| `I can attend all five program days from 9:00 AM to 1:00 PM, including Demo Day.` | `availability` | `<input type="checkbox">` | `required` | label has `check-label sm-span-2` |
| `I consent to my details being stored securely in the program registration system and accessed by authorized organizers for GATA-related communication.` | `consent` | `<input type="checkbox">` | `required` | label has `check-label sm-span-2` |

- Error alert (shown when `formError` is non-empty): `<p id="form-error" role="alert" className="alert-box sm-span-2">{formError}</p>`
- Submit button: `<button type="submit" id="submit-btn" className="btn btn-maroon sm-span-2" style={{ width: '100%' }}>Register your interest <ArrowIcon /></button>`
- Footnote: `<p className="sm-span-2" style={{ fontSize: '0.75rem', lineHeight: '1.25rem' }}>Your response is stored privately for organizers. No automatic admission or internship is promised. <em>(Standalone HTML preview mode: submits locally to unlock your share card.)</em></p>`

#### B. Post-Registration Success & Attending Card Generator (`<div id="reg-success">`)
1. **Success Banner (`.success-box`, `role="status"`):**
   - `<span style={{ fontSize: '1.875rem' }}>✓</span>`
   - `<h3 style={{ marginTop: '1rem', fontFamily: 'var(--font-display)', fontSize: '2.25rem', textTransform: 'uppercase', lineHeight: 1.1 }}>You’ve taken the first step.</h3>`
   - `<p style={{ marginTop: '1rem', fontSize: '0.875rem', lineHeight: '1.75rem' }}>Your interest in GATA 3.0 has been recorded in this preview session. This is not a confirmed place; final eligibility and program details are awaiting announcement.</p>`

2. **Attending Card Section (`<section aria-labelledby="attending-heading" className="attending-wrap">`):**
   - `<p style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.18em' }}>Make it yours</p>`
   - `<h3 id="attending-heading" style={{ marginTop: '0.75rem', fontFamily: 'var(--font-display)', fontSize: '2.25rem', textTransform: 'uppercase' }}>Your next chapter. Share it.</h3>`
   - `<p style={{ marginTop: '0.75rem', fontSize: '0.875rem', lineHeight: '1.5rem' }}>Personalize your “I’m attending” card, then share it on LinkedIn or any social platform. Tag the official <strong>GU TECH</strong> page so the community can find you.</p>`

3. **Live SVG Card Preview (`.card-preview-box` -> `svg#attending-svg`):**
   Use this **exact** `1080×1080` SVG markup in JSX (attach a `ref` for `XMLSerializer`):
   ```jsx
   <svg
     ref={svgRef}
     id="attending-svg"
     xmlns="http://www.w3.org/2000/svg"
     viewBox="0 0 1080 1080"
     width="1080"
     height="1080"
     role="img"
     aria-label={`GATA 3.0 I'm attending card for ${cardName || 'you'}. Venue GU TECH, Karachi. Registered interest, subject to confirmation.`}
   >
     <defs>
       <clipPath id="portrait-clip">
         <circle cx="803" cy="478" r="174" />
       </clipPath>
     </defs>
     <rect width="1080" height="1080" fill="#191919" />
     <rect x="44" y="44" width="992" height="992" fill="none" stroke="#323232" strokeWidth="2" />
     <rect x="74" y="78" width="10" height="72" fill="#8b181d" />
     <g fontFamily="Arial, Helvetica, sans-serif" fill="#FFFFFF">
       <text x="104" y="134" fontSize="64" fontWeight="900" letterSpacing="-4">GATA</text>
       <rect x="288" y="83" width="122" height="62" fill="#8b181d" />
       <text x="302" y="130" fontSize="47" fontWeight="700" letterSpacing="-2">3.0</text>
       <text x="1005" y="117" textAnchor="end" fontSize="24" letterSpacing="4">EDITION 03</text>
       <path d="M74 188H1006" stroke="#323232" strokeWidth="2" />
       <text x="74" y="279" fontSize="25" letterSpacing="5">THE NEXT CHAPTER STARTS HERE.</text>
       <text x="68" y="412" fontSize="105" fontWeight="900" letterSpacing="-6">I’M</text>
       <text x="68" y="522" fontSize="94" fontWeight="900" letterSpacing="-5">ATTENDING.</text>
       <rect x="74" y="556" width="150" height="9" fill="#8b181d" />
       <circle cx="803" cy="478" r="186" fill="none" stroke="#8b181d" strokeWidth="3" />
       <circle id="svg-avatar-bg" cx="803" cy="478" r="174" fill={avatarIndex === 1 ? '#8b181d' : '#323232'} />

       {photoDataUrl ? (
         <image
           id="svg-photo"
           href={photoDataUrl}
           x="629"
           y="304"
           width="348"
           height="348"
           clipPath="url(#portrait-clip)"
           preserveAspectRatio="xMidYMid slice"
         />
       ) : avatarIndex === 2 ? (
         <g id="svg-minimal-avatar" clipPath="url(#portrait-clip)">
           <circle cx="803" cy="437" r="68" fill="#FFFFFF" />
           <path d="M655 656c0-155 296-155 296 0" fill="#FFFFFF" />
           <circle cx="947" cy="348" r="88" fill="#8b181d" />
         </g>
       ) : (
         <text id="svg-initials" x="803" y="515" textAnchor="middle" fontSize="108" fontWeight="700">
           {initials}
         </text>
       )}

       <g id="svg-name-lines">
         {nameLines.map((line, i) => (
           <text key={i} x="74" y={696 + i * 58} fontSize="48" fontWeight="700" letterSpacing="-1">
             {line}
           </text>
         ))}
       </g>

       <path d="M74 858H1006" stroke="#323232" strokeWidth="2" />
       <rect x="74" y="894" width="9" height="60" fill="#8b181d" />
       <text x="102" y="918" fontSize="27" fontWeight="700" letterSpacing="1">GU TECH · KARACHI</text>
       <text x="102" y="957" fontSize="23">AI Talent Accelerator and Internship</text>
       <text x="1005" y="919" textAnchor="end" fontSize="22">LEARN. BUILD.</text>
       <text x="1005" y="953" textAnchor="end" fontSize="22">STAND OUT.</text>
       <text x="74" y="1005" fontSize="20" letterSpacing=".5">REGISTERED INTEREST · SUBJECT TO ORGANIZER CONFIRMATION</text>
     </g>
   </svg>
   ```

4. **Card Customization Controls:**
   - **Name Input:** `<label className="field-label" style={{ marginTop: '1.5rem' }}>Name on card<input id="card-name-input" type="text" maxLength={60} className="field-input" value={cardName} onChange={...} /></label>`
   - **Avatar Fieldset (`marginTop: '1.25rem', border: 0, padding: 0`):**
     - `<legend style={{ marginBottom: '0.75rem', fontSize: '0.875rem' }}>Choose your avatar</legend>`
     - Flex container (`display: 'flex', flexWrap: 'wrap', gap: '0.5rem'`) with 3 `.control-btn.avatar-btn` buttons:
       - `0`: `Charcoal initials`
       - `1`: `Maroon initials`
       - `2`: `Minimal avatar`
       - Active class & `aria-pressed` are `true` when `!photoDataUrl && avatarIndex === idx`. Clicking clears `photoDataUrl` and `cardNotice`.
   - **Photo Upload:**
     - Hidden `<input id="photo-input" type="file" accept="image/jpeg,image/png,image/webp" aria-label="Choose a photo for your attending card" className="hidden" />`
     - Button row (`marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem'`):
       - `#upload-photo-btn` (`.control-btn`, disabled when `busy`): label is `'Change photo'` if `photoDataUrl`, else `'Use my photo'`
       - `#remove-photo-btn` (`.control-btn`, visible only when `photoDataUrl` is truthy): `'Remove photo'`
     - Note: `<p style={{ marginTop: '0.75rem', fontSize: '0.875rem', lineHeight: '1.5rem' }}>JPG, PNG or WebP · Max 5 MB. Photos are center-cropped and processed only in your browser; they are not uploaded or saved.</p>`
   - **Action Buttons (`.card-actions-grid`):**
     - `#download-card-btn` (`.control-btn.primary`): `'Preparing…'` while exporting, else `'Download card · PNG'`
     - `#copy-caption-btn` (`.control-btn`): `'Copy post caption'`
   - **Suggested Caption Drawer:**
     - `<details style={{ marginTop: '1rem', borderBottom: '1px solid rgba(255, 255, 255, 0.2)', paddingBottom: '1rem' }}>`
     - `<summary style={{ display: 'flex', minHeight: '2.75rem', alignItems: 'center', fontSize: '0.875rem', textDecoration: 'underline', textUnderlineOffset: '4px' }}>View suggested caption</summary>`
     - `<textarea id="caption-textarea" aria-label="Suggested social media caption" readOnly rows={6} className="field-textarea" style={{ fontSize: '0.875rem', lineHeight: '1.5rem' }} value={CAPTION_TEXT} />`
     - Exact `CAPTION_TEXT`:
       ```text
       I’m attending GATA 3.0 — GU TECH AI Talent Accelerator and Internship at GU TECH, Karachi! Ready to learn, build and stand out.

       @GUTECH #GATA30 #GUTECH #AI #Karachi

       Registered interest; participation is subject to organizer confirmation.
       ```
   - **LinkedIn Share & Notice:**
     - `<a href="https://www.linkedin.com/feed/?shareActive=true" target="_blank" rel="noreferrer" style={{ marginTop: '0.75rem', display: 'inline-flex', minHeight: '2.75rem', alignItems: 'center', gap: '0.75rem', fontSize: '0.875rem', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '4px' }}>Open LinkedIn to post ↗</a>`
     - `<p style={{ fontSize: '0.875rem', lineHeight: '1.5rem' }}>Attach your downloaded card, paste the caption, and select GU TECH’s official page to tag it. This is a social card, not an admission pass.</p>`
     - `<p id="card-notice" role="status" aria-live="polite" style={{ marginTop: '1rem', fontSize: '0.875rem', lineHeight: '1.5rem' }}>{cardNotice}</p>`

---

### 5.11 Footer (`<footer className="site-footer">`)
- `.container.footer-top`:
  - `BrandMark` (`aria-label="Back to top"`)
  - `<a href="https://www.gutech.edu.pk/" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', minHeight: '2.75rem', alignItems: 'center', gap: '0.75rem', fontSize: '0.875rem' }}>GU TECH official website <ArrowIcon /></a>`
- `.container.footer-bottom`:
  - `<p>© {new Date().getFullYear()} GATA 3.0 · GU TECH. All rights reserved.</p>`
  - `<div style={{ display: 'flex', gap: '1.5rem' }}>`
    - `<a href="https://www.facebook.com/gutech.official/" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', textUnderlineOffset: '4px' }}>Facebook ↗</a>`
    - `<a href="#register">Learn. Build. Stand out.</a>`
  - `</div>`

---

## 6. Exact Interactive Logic & Algorithms (for React Implementation)

### 6.1 Form Validation (`handleSubmit`)
Read fields from form state or `FormData`:
- `fullName = String(values.fullName || '').trim().slice(0, 120)`
- `email = String(values.email || '').trim().slice(0, 254)`
- `website = String(values.website || '').trim()` (honeypot)
- `availability` (boolean, must be `true`)
- `consent` (boolean, must be `true`)

Validation order & exact error strings:
1. If `!fullName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)`:
   -> `"Please enter your full name and a valid email address."`
2. If `!availability || !consent`:
   -> `"Please confirm your availability and consent."`
3. If `website` is non-empty:
   -> `"Unable to submit this form."`
4. On success:
   - Set `submitted = true` (hides `#reg-form`, shows `#reg-success`)
   - Seed `cardName = fullName`

### 6.2 Name Wrapping & Initials (`computeNameLines` & `initials`)
```js
export function computeNameLines(name) {
  const words = (name.trim() || 'YOUR NAME').toUpperCase().split(/\s+/);
  const lines = [''];
  words.forEach((word) => {
    const last = lines.length - 1;
    if ((lines[last] + ' ' + word).trim().length > 20 && lines[last]) {
      lines.push(word);
    } else {
      lines[last] = (lines[last] + ' ' + word).trim();
    }
  });
  return lines.slice(0, 3).map((line) => (
    line.length > 23 ? `${line.slice(0, 22)}…` : line
  ));
}

export function computeInitials(name) {
  return (name.trim() || 'G A')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0] || '')
    .join('')
    .toUpperCase();
}
```

### 6.3 Photo Upload & Center-Crop (`handlePhotoChange`)
1. Guard: ignore if no file selected. Clear `cardNotice`.
2. Validate: `['image/jpeg', 'image/png', 'image/webp'].includes(file.type)` and `file.size <= 5 * 1024 * 1024`.
   - On failure, set `cardNotice = 'Choose a JPG, PNG or WebP image smaller than 5 MB.'` and reset input `value = ''`.
3. Set `busy = true`, create `url = URL.createObjectURL(file)`.
4. Load `new Image()`, set `img.src = url`, `await img.decode()`.
5. Create `600×600` offscreen `<canvas>`, compute `side = Math.min(img.naturalWidth, img.naturalHeight)`, draw square center crop:
   ```js
   ctx.drawImage(
     img,
     (img.naturalWidth - side) / 2,
     (img.naturalHeight - side) / 2,
     side,
     side,
     0,
     0,
     600,
     600
   );
   ```
6. Save `photoDataUrl = canvas.toDataURL('image/jpeg', 0.88)`.
7. On decode/canvas error: `cardNotice = 'That image could not be opened. Please try another photo.'`.
8. In `finally`: `URL.revokeObjectURL(url)`, `busy = false`, reset file input `value = ''`.

### 6.4 SVG-to-PNG Export (`handleDownloadCard`)
1. Guard: if `busy` or `!svgRef.current`, return. Set `busy = true`, clear `cardNotice`.
2. Serialize SVG:
   ```js
   const xml = new XMLSerializer().serializeToString(svgRef.current);
   const url = URL.createObjectURL(new Blob([xml], { type: 'image/svg+xml;charset=utf-8' }));
   ```
3. Load into `new Image()`, `await img.decode()`, draw onto a `1080×1080` `<canvas>`.
4. Export PNG blob via `canvas.toBlob(..., 'image/png')`.
5. Trigger anchor download:
   - `cleanName = (cardName.trim() || 'attending').replace(/[^a-z0-9]+/gi, '-').slice(0, 64)`
   - Filename: `'GATA-3.0-' + cleanName + '.png'`
   - Revoke download URL after `60000` ms.
   - Set `cardNotice = 'Your PNG is ready. Attach it to your post and tag the official GU TECH page.'`.
6. On error: `cardNotice = 'The card could not be downloaded. Please try again in a current browser.'`.
7. In `finally`: revoke SVG Blob URL, `busy = false`.

### 6.5 Copy Caption (`handleCopyCaption`)
- Try `await navigator.clipboard.writeText(CAPTION_TEXT)`:
  - Success: `cardNotice = 'Caption copied. Select the official GU TECH page when adding your tag.'`
  - Error: `cardNotice = 'Clipboard access is unavailable. Select and copy the caption below.'` and focus `captionTextareaRef.current` (also ensure `<details>` is open if needed, or keep `readOnly` textarea focusable).

---

## 7. Important React Porting Notes

1. **Hero Base64 Image:** In the original `index.html`, line 1336 holds a `1,813,562`-character base64 PNG for `#hero-img`. When migrating to React, extract that base64 payload into `public/hero-building.png` (or `src/assets/hero-building.png`) rather than keeping a 1.8 MB string inside a `.jsx` file, while preserving the exact `onError` fallback to `#hero-fallback`.
2. **SVG Attributes in JSX:** Convert kebab-case SVG attributes (`stroke-width`, `clip-path`, `font-family`, `font-size`, `font-weight`, `letter-spacing`, `text-anchor`, `preserveAspectRatio`) to React camelCase (`strokeWidth`, `clipPath`, `fontFamily`, `fontSize`, `fontWeight`, `letterSpacing`, `textAnchor`, `preserveAspectRatio`). When `XMLSerializer` serializes the rendered DOM node, React outputs valid kebab-case SVG attributes automatically.
3. **Accessibility Parity:** Preserve every `aria-label`, `aria-expanded`, `aria-pressed`, `aria-hidden`, `aria-live="polite"`, `role="alert"`, `role="status"`, `role="region"`, `tabIndex={0}`, `<caption className="sr-only">`, `<th scope="col|row">`, and the skip link (`#about`).
4. **Sticky Anchor Offset:** Keep `scroll-padding-top: 110px` on `html` and `scroll-margin-top: 6rem` on `.timeline-section` so anchor links (`#about`, `#journey`, `#internship`, `#timeline`, `#faqs`, `#register`) never land underneath the `6rem` sticky header.
