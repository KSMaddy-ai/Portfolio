# DESIGN.md — Madhesh Prasath Portfolio

> **Role & Positioning:** Product / UI-UX Designer · Motion Graphics & Video Editor (7+ Years Experience)  
> **Stack:** Zero-build Vanilla HTML5, CSS3 (Custom Properties), Vanilla ES6+ JavaScript  
> **Aesthetic Direction:** Editorial Studio & Scroll-Triggered Storytelling — high-contrast monochrome surfaces with a single electric cobalt accent, crisp architectural borders, and purposeful motion choreography.

---

## 1. Design Principles & Anti-Patterns ("Do Not Do")

### Do
- **Dual-Craft Clarity:** Balance structured enterprise UI/UX case studies with cinema-grade motion & video storytelling.
- **On-Demand Heavy Media:** Load Google Drive (`/preview`) and YouTube (`/embed`) iframes **only** inside the interactive Theater Modal on click—never embed 8+ simultaneous iframes on initial page load.
- **Accessible by Default:** WCAG 2.2 AA contrast (≥ 4.5:1 body, ≥ 3:1 large text/UI) in **both** Dark and Light themes, full keyboard navigation (`Esc` closes modal, visible focus rings), and `prefers-reduced-motion` support.
- **Zero-Build Simplicity:** Keep HTML/CSS/JS clean, modular, and heavily commented so it can be edited directly or with AI ("Vibe Coding").

### Do Not Do (Anti-AI-Slop Rules)
- No generic purple/pink gradients, floating neon blobs, or filler marketing buzzwords.
- No emojis as UI icons—use crisp inline SVG icons (Lucide-style).
- No animating layout properties (`width`, `height`, `top`, `left`); animate only `transform`, `opacity`, and `filter`.
- No transition smearing on theme switch—temporarily suppress CSS transitions during the Dark ↔ Light toggle frame.
- No uniform 3-column template grids everywhere—use asymmetric editorial bento/featured layouts for hero work and clean structured grids for video reels.

---

## 2. Color System (Semantic Tokens — Dark & Light)

One neutral ramp + one electric cobalt accent ramp (`#2563EB` light / `#3B82F6` dark).  
Theme switching uses a single mechanism: `data-theme="dark"` (default) or `data-theme="light"` on `<html>`, persisted in `localStorage`.

### Primitive Palette (Hex)
- **Neutrals:** `#09090B`, `#111114`, `#18181B`, `#27272A`, `#3F3F46`, `#71717A`, `#A1A1AA`, `#E4E4E7`, `#F4F4F5`, `#FAFAFA`, `#FFFFFF`
- **Accent (Cobalt):** `#1D4ED8`, `#2563EB`, `#3B82F6`, `#60A5FA`
- **Status (Live/Available):** `#10B981` (dark) / `#059669` (light)

### Semantic Tokens

| Token | Dark Theme (`[data-theme="dark"]`) | Light Theme (`[data-theme="light"]`) | Role |
| :--- | :--- | :--- | :--- |
| `--color-bg-canvas` | `#09090B` | `#FAFAFA` | Page background |
| `--color-bg-surface` | `#111114` | `#FFFFFF` | Cards, panels, modal surface |
| `--color-bg-elevated` | `#18181B` | `#F4F4F5` | Hover states, filter pills, chips |
| `--color-text-primary` | `#FAFAFA` | `#09090B` | Headings & primary copy |
| `--color-text-secondary` | `#A1A1AA` | `#475569` | Body descriptions & metadata |
| `--color-text-muted` | `#71717A` | `#64748B` | Captions, timestamps, footnotes |
| `--color-border-subtle` | `#27272A` | `#E4E4E7` | Hairline 1px borders & dividers |
| `--color-border-strong` | `#3F3F46` | `#CBD5E1` | Hover borders & active outlines |
| `--color-accent-solid` | `#3B82F6` | `#2563EB` | Primary CTA background (1 per view) |
| `--color-accent-on-solid` | `#FFFFFF` | `#FFFFFF` | Text/icon on solid accent |
| `--color-accent-soft` | `rgba(59, 130, 246, 0.14)` | `rgba(37, 99, 235, 0.10)` | Accent badge/chip tint |
| `--color-accent-text` | `#60A5FA` | `#1D4ED8` | Accent text & inline links |
| `--color-focus-ring` | `#60A5FA` | `#2563EB` | Keyboard `:focus-visible` outline |

---

## 3. Typography System

- **Display & Headings:** `'Space Grotesk', system-ui, sans-serif` (weights `500`, `600`, `700`)
- **Body & UI:** `'Archivo', system-ui, sans-serif` (weights `400`, `500`, `600`)
- **Metrics, Tags & Monospace:** `'JetBrains Mono', monospace` (weights `400`, `500`)
- **Root Rendering:** `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;` on `html`.

### Type Scale (in `rem` with unitless `line-height` & `em` tracking)

| Role | Size | Line Height | Letter Spacing | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display (`h1`)** | `clamp(2.5rem, 5.5vw, 4.75rem)` | `1.05` | `-0.03em` | `text-wrap: balance` |
| **Section Title (`h2`)** | `clamp(1.75rem, 3vw, 2.5rem)` | `1.15` | `-0.02em` | `text-wrap: balance` |
| **Card Title (`h3`)** | `1.25rem` (`20px`) | `1.3` | `-0.01em` | Max 2 lines |
| **Body (`p`)** | `1rem` (`16px`) | `1.6` | `0` | Max measure `65ch`, `text-wrap: pretty` |
| **UI / Nav / Meta** | `0.875rem` (`14px`) | `1.45` | `0` | Weight `400`–`500` |
| **Eyebrow / Tag** | `0.75rem` (`12px`) | `1.2` | `0.06em` | Uppercase, `JetBrains Mono` |
| **Metric Numbers** | `clamp(1.75rem, 3vw, 2.5rem)` | `1.1` | `-0.02em` | `font-variant-numeric: tabular-nums` |

---

## 4. Layout, Spacing & Breakpoints

- **Container:** `max-width: 1200px`, horizontal padding `clamp(1.25rem, 4vw, 2.5rem)`.
- **8pt Spacing Scale:** `--space-1: 0.25rem` (4px), `--space-2: 0.5rem` (8px), `--space-3: 0.75rem` (12px), `--space-4: 1rem` (16px), `--space-6: 1.5rem` (24px), `--space-8: 2rem` (32px), `--space-12: 3rem` (48px), `--space-16: 4rem` (64px), `--space-24: 6rem` (96px).
- **Border Radius:** `--radius-sm: 6px`, `--radius-md: 12px`, `--radius-lg: 18px`, `--radius-pill: 9999px`.
- **Breakpoints:**
  - Mobile: `< 640px` (single column, sticky bottom/compact header)
  - Tablet: `640px – 1023px` (2-column grids)
  - Desktop: `≥ 1024px` (editorial asymmetric grids + 3-column video reels)

---

## 5. Page Architecture & Real Content Mapping

1. **Sticky Header (`64px` height)**
   - Brand mark: `Madhesh Prasath` + `Chennai, IN` status dot
   - Nav links: `Work`, `Motion & Video`, `Experience`, `Contact`
   - Actions: **Dark/Light Theme Toggle** + **Resume PDF** button (`Resume/Madhesh Prasath - Resume.pdf`)

2. **Hero Section + Impact Strip**
   - Eyebrow: `PRODUCT DESIGNER · MOTION GRAPHICS · 7+ YEARS`
   - Headline: Simplifying complex enterprise & AI workflows through systems thinking and motion storytelling.
   - Primary CTA: **Watch Featured Reel** (opens *Smart Commerce Concierge* / *Smart Marketing Concierge* selector in Theater Modal)
   - Secondary CTA: **Explore Case Studies**
   - **Impact Strip (`tabular-nums`):**
     - `7+ Yrs` IT & Design Experience
     - `10,000+` Enterprise Users Impacted
     - `120+` Figma Design System Components
     - `~30%` Faster Task Completion

3. **Selected UI/UX & AI Case Studies (`#work`)**
   - 3 Featured Framer Case Study Cards + 1 Main Framer Portfolio Banner (`maddyks.framer.ai`):
     - `01` — `https://mycasestudy001.framer.ai/` *(Drafted title: AI-Driven Enterprise Workflow Architecture — easy-to-edit in `script.js`)*
     - `02` — `https://mycasestudy002.framer.ai/` *(Drafted title: Multi-Brand Figma Design System & Tokens — easy-to-edit in `script.js`)*
     - `03` — `https://mycasestudy003.framer.ai/` *(Drafted title: Data-Heavy Operational Dashboards (WCAG 2.1 AA) — easy-to-edit in `script.js`)*

4. **Motion Graphics & Video Editing Showcase (`#motion`)**
   - **Filter Tabs:** `All`, `Explainer Videos (Drive)`, `YouTube & GeM Campaigns`, `Shorts & Playlists`, `Instagram Reels & Posts`
   - **Google Drive Explainer Videos (2):**
     - *Future of Commerce – Smart Commerce Concierge* (`1msbGulnuXTYcO2z2VkhxO-z_HExEkbUx/preview`)
     - *Future of Marketing – Smart Marketing Concierge* (`1KL1ri1CnINRaLLVDcZm50sjyi-js53qd/preview`)
   - **YouTube Videos, Short & Playlist (6):**
     - *Easy Access to Finance for Your GeM Orders!* (`F2o0Ipg9lqM`)
     - *Big Update! Caution Money Discontinued on GeM!* (`5nlgSlkM4Vo`)
     - *GeM is Transforming India’s MSEs Forever!* (`sKsoI-RvMMM`)
     - *7 Years of SWAYATT: Equitable Access through e-Transactions* (`F3DsXjOJJto`)
     - *One Opportunity Creates a Ripple* — YouTube Short (`F1Ys2Llt6g0`)
     - *GeM Dashboard Monitoring & Walkthroughs* — YouTube Playlist (`PLsV56B8jjgAKBfn4DI1zMMic-K58u2LP9`)
   - **Instagram Reels & Carousels (4):**
     - 2 Posts/Carousels + 2 Reels linked cleanly with external-link indicator cards.

5. **Experience & Craft (`#experience`)**
   - **TCS Timeline:**
     - `Product Designer` (Aug 2025 – Present)
     - `UI/UX Designer` (Jul 2020 – Jun 2025)
     - `Production Support Engineer` (Sep 2019 – May 2020)
   - **Education:** B.E. Computer Science & Engineering, KLN College of Engineering (2015 – 2019)
   - **Skills Matrix:** `Product & UX`, `AI Design & Motion`, `Tools` (Figma, Framer, After Effects, Illustrator, Photoshop, Google AI Studio, Claude Code, etc.)

6. **Contact & Footer (`#contact`)**
   - Direct Email (`mprasathks@gmail.com` with 1-click Copy button), Phone (`+91 96292 19628`), LinkedIn (`linkedin.com/in/ksmaddy/`), Framer (`maddyks.framer.ai`), Resume PDF download.

7. **Theater Video Modal**
   - Accessible `<dialog>` / ARIA modal (`role="dialog"`, `aria-modal="true"`, `Esc` key & backdrop close, focus return to trigger).
   - Dynamically mounts either Google Drive `/preview` iframe or YouTube `/embed/` iframe on click and unmounts on close (stops audio/playback immediately).
   - Includes a direct **"Open in Google Drive / YouTube"** fallback link in the modal header.

---

## 6. Motion Choreography (`better-motion` Rules)

- **Easing:** `cubic-bezier(0.2, 0, 0, 1)` for UI enters/exits and hover elevation.
- **Durations:**
  - Buttons, chips & links: `150ms` (press scale `0.96`)
  - Filter tabs & cards: `250ms`
  - Theater modal enter: `350ms` (`scale(0.98)` → `1`, `opacity: 0` → `1`); exit: `150ms`
- **Scroll Reveals:** `IntersectionObserver` triggers subtle `translateY(12px)` + `opacity` + `4px` blur reveal (`300ms`, staggered `80ms`–`100ms` for hero elements).
- **Theme Switch Safety:** JS adds `.theme-switching` class (`transition: none !important`) for 1 animation frame during Dark ↔ Light toggle.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables travel/blur transforms and uses instant/opacity fades only.
