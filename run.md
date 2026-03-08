# ☕ Sweet Cafe — Project Documentation

> A pixel-accurate, fully animated coffee shop landing page built with vanilla HTML, CSS & JavaScript.

---

## Table of Contents

1. [How to Run](#how-to-run)
2. [Project Structure](#project-structure)
3. [Layout Architecture](#layout-architecture)
4. [Component Reference](#component-reference)
5. [Design Tokens](#design-tokens)
6. [Animations & Keyframes](#animations--keyframes)
7. [JavaScript Features](#javascript-features)
8. [Responsive Breakpoints](#responsive-breakpoints)
9. [External Dependencies](#external-dependencies)
10. [Assets Inventory](#assets-inventory)

---

## How to Run

### Option 1 — Direct Open (Simplest)

No build tools, servers, or dependencies are required. Simply open the HTML file in any modern browser:

```
1. Navigate to the project folder.
2. Double-click  index.html  (or right-click → Open with → your browser).
```

### Option 2 — VS Code Live Server (Recommended for Development)

Using the **Live Server** extension gives you automatic hot-reload on file changes:

```
1. Open this folder in VS Code.
2. Install the "Live Server" extension (ritwickdey.LiveServer) if not already installed.
3. Right-click  index.html  → "Open with Live Server".
4. The page opens at  http://127.0.0.1:5500  (default port).
```

### Option 3 — Python HTTP Server

```bash
# From the project root folder:
python -m http.server 8000

# Then open  http://localhost:8000  in your browser.
```

### Option 4 — Node.js (npx)

```bash
npx serve .
```

### Browser Compatibility

| Browser | Minimum Version |
|---------|----------------|
| Chrome  | 64+            |
| Firefox | 69+            |
| Safari  | 12.1+          |
| Edge    | 79+            |

> **Note:** The site requires an internet connection on first load for Google Fonts and testimonial avatar images (hosted on `i.pravatar.cc`). After caching, basic offline viewing works.

---

## Project Structure

```
coffee shop landing page/
│
├── index.html              # Main HTML document (474 lines)
├── styles.css              # Complete stylesheet — tokens, layout, responsive (1620+ lines)
├── script.js               # All JavaScript — animations, carousel, forms (247 lines)
│
├── assets/                 # All local images (20 files)
│   ├── cup.png             # Hero section — signature cup
│   ├── beans.png           # Floating bean decoration / food card
│   ├── bg_img_hero.png     # Food card image
│   ├── coffee beans.png    # Bean texture
│   ├── cover.png           # Food card — Classic Tea
│   ├── Frame 4.png         # Food card — Artisan Sandwich
│   ├── image.png           # Drink card — Caramel Macchiato
│   ├── Paper Cup Mockup.png              # Drink card — Choco Coffee
│   ├── Paper Cup Mockup 2.png            # Drink card — Espresso
│   ├── Paper Cup Mockup with Sleeves.png # Drink card — Caffe Americano
│   ├── Paper Cup Mockup with Sleeves-1.png # Drink card — Caffe Latte
│   ├── pc.png              # Drink card — Caffe Mocha
│   ├── person.jpg          # Food card image
│   ├── spilled.png         # About section — spilled coffee beans
│   ├── spreaded beans.png  # Food card — Green Tea
│   ├── 1(2).png
│   ├── MacBook Pro 16 inch Right View Mockup.png
│   ├── MacBook Pro 16 inch Right View Mockup (1).png
│   ├── Pro Display XDR Front View Mockup.png
│   └── Screenshot 2026-03-08 145123.png
│
├── file.css                # Original Figma CSS export (unused in production)
├── SweetCafe_BuildGuide.pdf    # Design reference document
├── SweetCafe_BuildGuide.docx   # Design reference document
└── .git/                   # Git repository (remote: GitHub)
```

### File Roles

| File | Purpose | Lines |
|------|---------|-------|
| `index.html` | Semantic HTML structure — no inline styles or scripts | ~474 |
| `styles.css` | All visual styling: design tokens, component styles, animations, responsive rules | ~1620 |
| `script.js` | All interactivity: scroll animations, carousel, form validation, counters | ~247 |

---

## Layout Architecture

The page follows a **single-column, full-width section** layout with alternating background colours (cream ↔ brown) separated by SVG zigzag dividers.

### Visual Flow (Top to Bottom)

```
┌──────────────────────────────────────────────┐
│              LOADING SCREEN                   │  ← Full-screen overlay (fades out)
├──────────────────────────────────────────────┤
│              NAVBAR (Fixed)                   │  ← Sticky top bar, transparent → solid on scroll
│  Logo  |  Links  |  Search  |  Cart  |  ☰   │
├──────────────────────────────────────────────┤
│                                              │
│              HERO SECTION                     │  ← Gradient background (#C48A3F → #8B5E3C)
│   Tagline · Title · Subtitle · CTA Button    │     Floating coffee bean decorations
│   Social Icons · Navigation Dots             │     Hero cup image on right
│              Cup Image →                     │
│                                              │
├──────────────────────────────────────────────┤
│          DRINKS SECTION (cream bg)           │  ← "Choose Your Coffee"
│                                              │
│   ┌─────┐  ┌─────┐  ┌─────┐                │     3-column product grid
│   │Card1│  │Card2│  │Card3│                 │     (2 rows × 3 columns)
│   └─────┘  └─────┘  └─────┘                │
│   ┌─────┐  ┌─────┐  ┌─────┐                │     6 drink cards total
│   │Card4│  │Card5│  │Card6│                 │
│   └─────┘  └─────┘  └─────┘                │
│                                              │
├──────▲▼▲▼▲▼▲▼▲▼  ZIGZAG DIVIDER  ▲▼▲▼▲▼▲──┤  ← SVG cream-to-brown transition
│                                              │
│           ABOUT US (brown bg)                │  ← Two-column layout
│                                              │
│   Text Content          │  Image             │     Left: label, heading, paragraph, stats, CTA
│   Stats: 12+ / 50K+ / 15                    │     Right: spilled.png with hover rotation
│                                              │
├──────▲▼▲▼▲▼▲▼▲▼  ZIGZAG DIVIDER  ▲▼▲▼▲▼▲──┤  ← SVG brown-to-cream transition
│                                              │
│           FOOD SECTION (cream bg)            │  ← "Freshly Baked & Brewed"
│                                              │
│   ┌─────┐  ┌─────┐  ┌─────┐                │     Same 3×2 product grid layout
│   │Card1│  │Card2│  │Card3│                 │     6 food/drink pairing cards
│   └─────┘  └─────┘  └─────┘                │
│   ┌─────┐  ┌─────┐  ┌─────┐                │
│   │Card4│  │Card5│  │Card6│                 │
│   └─────┘  └─────┘  └─────┘                │
│                                              │
├──────▲▼▲▼▲▼▲▼▲▼  ZIGZAG DIVIDER  ▲▼▲▼▲▼▲──┤  ← SVG cream-to-brown transition
│                                              │
│          TESTIMONIALS (brown bg)             │  ← "What Our Customers Say"
│                                              │
│   ◀  ┌──────────────────────┐  ▶            │     Horizontal sliding carousel
│      │  Photo · Name · Role  │               │     5 testimonial cards
│      │  ★★★★★ · Quote        │               │     Glassmorphism card style
│      └──────────────────────┘               │     Dot navigation below
│           ● ○ ○ ○ ○                         │
│                                              │
├──────────────────────────────────────────────┤
│          FOOTER (dark bg #1A0F08)            │
│                                              │
│   Newsletter heading & subtitle              │     Email subscription form
│   [ your@email.com ] [ Subscribe ]           │     Footer links row
│   ─────────────────────                      │     Copyright notice
│   Privacy · Terms · Careers · Contact        │
│   © 2025 Sweet Cafe                          │
│                                              │
└──────────────────────────────────────────────┘

                                    ┌───┐
                                    │ ↑ │  ← Back-to-top button (appears after 500px scroll)
                                    └───┘
```

---

## Component Reference

### 1. Loading Screen

| Property | Value |
|----------|-------|
| Class | `.loader` |
| Behaviour | Covers viewport on page load; fades out after 600 ms |
| Visual | Centered animated SVG coffee cup icon on dark background |
| Z-index | `9999` (above everything) |
| Transition | Opacity fade-out + hidden class applied via JS |

**HTML:** Full-screen `<div class="loader">` with inline SVG coffee cup art.

**JS:** On `window.load`, a 600 ms timeout adds `.hidden` class which sets `opacity: 0` and `pointer-events: none`.

---

### 2. Navbar

| Property | Value |
|----------|-------|
| Class | `.navbar` |
| Position | `fixed`, top, full-width |
| Z-index | `1000` |
| Initial State | Transparent background |
| Scroll State | Solid brown background (`.navbar--scrolled`) at 60px scroll |
| Height | ~70px desktop |

**Sub-components:**

| Element | Class | Description |
|---------|-------|-------------|
| Logo | `.navbar__logo` | "Sweet Cafe" text with Playfair Display font |
| Nav Links | `.navbar__links > .navbar__link` | Drinks, About, Food, Reviews, Contact — smooth scroll anchors |
| Search Bar | `.navbar__search` | Text input with rounded borders |
| Cart Button | `.navbar__cart` | SVG cart icon with `.navbar__cart-badge` (count: 3) |
| Hamburger | `.navbar__hamburger` | Three-line toggle button (visible on mobile only) |
| Mobile Drawer | `.navbar__mobile-drawer` | Slide-down panel with links + search (visible when `.open`) |

**JS Behaviour:**
- Scroll listener toggles `.navbar--scrolled` class at 60px threshold.
- Hamburger click toggles `.open` on both the hamburger and the mobile drawer.

---

### 3. Hero Section

| Property | Value |
|----------|-------|
| Class | `.hero` |
| ID | `#hero` |
| Layout | Two-column flex: content (left) + image (right) |
| Background | Linear gradient from `--color-hero-start` to `--color-hero-end` |
| Min-height | `100vh` |
| Padding-top | `100px` (accounts for fixed navbar) |

**Sub-components:**

| Element | Class | Description |
|---------|-------|-------------|
| Floating Beans | `.hero__bean--1` to `--6` | Decorative coffee bean shapes using CSS background-image with `float` animation at staggered delays |
| Tagline | `.hero__tagline` | "Freshly Roasted & Brewed" — small uppercase text |
| Title | `.hero__title` | "We Provide the Best *Coffee* For You" — Playfair Display, italic emphasis, text-shadow |
| Subtitle | `.hero__subtitle` | Descriptive paragraph (Lato 300 weight) |
| CTA Button | `.hero__cta` | "Order Now →" — gold background, glow hover effect |
| Social Links | `.hero__social` | Facebook, Twitter, Instagram SVG icons |
| Navigation Dots | `.hero__dots > .hero__dot` | Three decorative dots (first one active/gold) |
| Cup Image | `.hero__cup-img` | `assets/cup.png` — drops in with `hero-cup-shadow` |

---

### 4. Product Grid (Drinks & Food Sections)

| Property | Value |
|----------|-------|
| Section Class | `.section.section--cream` |
| Grid Class | `.product-grid` |
| Layout | CSS Grid: `repeat(3, 1fr)` — 3 columns on desktop |
| Gap | `var(--space-md)` (24px) |
| Responsive | 2 columns on tablet, 1 column on mobile |

**Section Header:**

| Element | Class | Description |
|---------|-------|-------------|
| Label | `.section__label` | Uppercase gold text (e.g., "Our Menu", "Pair It Up") |
| Heading | `.section__heading` | Large Playfair Display heading with gradient underline (`::after` pseudo-element) |

**Product Card (`.product-card`):**

| Element | Class | Description |
|---------|-------|-------------|
| Image Wrapper | `.product-card__img-wrapper` | Overflow-hidden container with cream background |
| Badge | `.product-card__badge` | Optional tag — "Popular", "New", "Best Seller" — gradient background with box-shadow |
| Product Image | `.product-card__img` | Product photo, hover: brightness(1.05) saturate(1.1) |
| Card Body | `.product-card__body` | Name, price, and add-to-cart button |
| Product Name | `.product-card__name` | Playfair Display, brown text |
| Price | `.product-card__price` | Bold gold text |
| Cart Button | `.product-card__btn` | SVG cart icon + "Add to Cart" text, hover turns gold |

**Hover Effects (Enhanced):**
- Card lifts with `translateY(-8px)` using `cubic-bezier(0.34, 1.56, 0.64, 1)`
- Box-shadow expands to `0 12px 32px rgba(139, 94, 60, 0.25), 0 0 0 1px rgba(212, 163, 90, 0.15)`
- Image brightness and saturation boost on hover

**Drinks Section Products:**

| # | Name | Price | Badge | Image |
|---|------|-------|-------|-------|
| 1 | Choco Coffee | $4.99 | Popular | Paper Cup Mockup.png |
| 2 | Espresso | $3.49 | — | Paper Cup Mockup 2.png |
| 3 | Caffe Americano | $3.99 | New | Paper Cup Mockup with Sleeves.png |
| 4 | Caffe Latte | $4.49 | — | Paper Cup Mockup with Sleeves-1.png |
| 5 | Caffe Mocha | $5.29 | Best Seller | pc.png |
| 6 | Caramel Macchiato | $5.49 | — | image.png |

**Food Section Products:**

| # | Name | Price | Badge | Image |
|---|------|-------|-------|-------|
| 1 | Artisan Sandwich | $6.99 | — | Frame 4.png |
| 2 | Classic Tea | $2.99 | Popular | cover.png |
| 3 | Green Tea | $3.49 | — | spreaded beans.png |
| 4 | Matcha Latte | $4.79 | New | beans.png |
| 5 | Fluffy Pancake | $5.99 | — | bg_img_hero.png |
| 6 | Cupcake | $3.99 | — | person.jpg |

---

### 5. Zigzag Dividers

| Property | Value |
|----------|-------|
| Element | `<svg class="zigzag-divider">` |
| ViewBox | `0 0 1200 50` |
| Variants | `.zigzag-divider--top` (cream → brown), `.zigzag-divider--bottom` (brown → cream) |
| Fill | `#8B5E3C` with overlapping polygons at 60% opacity |
| Width | 100% viewport width |
| Display | `block` with negative margins to eliminate gaps |

Three zigzag dividers separate the alternating cream/brown sections.

---

### 6. About Us Section

| Property | Value |
|----------|-------|
| Class | `.about` |
| ID | `#about` |
| Layout | Two-column flex: content (left) + image (right) |
| Background | `--color-brown` (#8B5E3C) |
| Text Colour | White |

**Sub-components:**

| Element | Class | Description |
|---------|-------|-------------|
| Label | `.about__label` | "About Us" — small gold uppercase text |
| Heading | `.about__heading` | Playfair Display, white |
| Text | `.about__text` | Body paragraph about the cafe's history |
| Stats Row | `.about__stats` | Flex row with three stat boxes |
| Stat Number | `.about__stat-number` | Animated counter (`data-count` attribute) |
| Stat Label | `.about__stat-label` | "Years" / "Cups Served" / "Awards" |
| CTA Link | `.about__cta` | "Learn More →" — styled inline link |
| Image | `.about__image` | `spilled.png` — hover adds 3° rotation |

**Statistics:**

| Stat | Count | Suffix | Label |
|------|-------|--------|-------|
| Years | 12 | + | Years |
| Cups Served | 50 | K+ | Cups Served |
| Awards | 15 | — | Awards |

**Animations:**
- Content enters from left (`.animate-left`)
- Image enters from right (`.animate-right`)
- Counter numbers animate from 0 to target value when scrolled into view

---

### 7. Testimonials Carousel

| Property | Value |
|----------|-------|
| Class | `.feedback` |
| ID | `#feedback` |
| Layout | Horizontal sliding carousel |
| Background | Inherits brown section background |
| Auto-advance | Every 5 seconds |

**Structure:**

| Element | Class | Description |
|---------|-------|-------------|
| Container | `.feedback__container` | Centred content wrapper |
| Label | `.feedback__label` | "Testimonials" — small gold text |
| Heading | `.feedback__heading` | "What Our Customers Say" |
| Carousel | `.feedback__carousel` | `overflow: hidden` container |
| Track | `.feedback__track` | Flex row of slides, `translateX` for sliding |
| Slide | `.feedback__slide` | Individual slide wrapper |
| Dots | `.feedback__dots > .feedback__dot` | 5 navigation dots |

**Testimonial Card (`.testimonial-card`):**

| Element | Class | Description |
|---------|-------|-------------|
| Photo | `.testimonial-card__photo` | 80×80px circular avatar from `i.pravatar.cc` |
| Name | `.testimonial-card__name` | Reviewer name (Playfair Display) |
| Role | `.testimonial-card__role` | Subtitle text |
| Stars | `.testimonial-card__stars` | Unicode star characters (★/☆) |
| Quote | `.testimonial-card__quote` | Review text in italics |

**Glassmorphism Styling:**
- `background: rgba(255,255,255,0.08)`
- `backdrop-filter: blur(8px)`
- `border: 1px solid rgba(255,255,255,0.12)`

**Carousel Behaviour (JS):**
- Responsive `slidesPerView`: 3 on desktop, 2 on tablet, 1 on mobile
- Auto-advances every 5 seconds (pauses on interaction)
- Dot click navigates to specific slide
- Touch swipe support (30px threshold)
- Loops back to first slide after the last

**Testimonials Data:**

| # | Name | Role | Rating | Avatar |
|---|------|------|--------|--------|
| 1 | Sarah M. | Coffee Enthusiast | ★★★★★ | pravatar.cc/150?img=32 |
| 2 | James R. | Freelance Designer | ★★★★★ | pravatar.cc/150?img=12 |
| 3 | Amira K. | Food Blogger | ★★★★★ | pravatar.cc/150?img=47 |
| 4 | Daniel P. | Marketing Manager | ★★★★☆ | pravatar.cc/150?img=60 |
| 5 | Lisa W. | University Student | ★★★★★ | pravatar.cc/150?img=25 |

---

### 8. Footer / Newsletter

| Property | Value |
|----------|-------|
| Class | `.footer` |
| ID | `#contact` |
| Background | `--color-dark-bg` (#1A0F08) |
| Text Colour | White / cream |

**Sub-components:**

| Element | Class | Description |
|---------|-------|-------------|
| Heading | `.footer__heading` | "Subscribe to Get the Latest News" |
| Subtitle | `.footer__subtitle` | Descriptive text |
| Form | `.footer__form` | Email input + submit button (client-side validation) |
| Input | `.footer__input` | Email field with placeholder |
| Button | `.footer__btn` | "Subscribe" — gold background |
| Divider | `.footer__divider` | Horizontal line separator |
| Links | `.footer__links > .footer__link` | Privacy Policy, Terms of Service, Careers, Contact |
| Copyright | `.footer__copy` | "© 2025 Sweet Cafe. All rights reserved." |

**Form Validation (JS):**
- Email regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Invalid → input shakes (CSS `shake` animation) + red border
- Valid → ripple animation on button + success message for 3 seconds

---

### 9. Back-to-Top Button

| Property | Value |
|----------|-------|
| Class | `.back-to-top` |
| Position | `fixed`, bottom-right corner |
| Appears | When scroll > 500px |
| Behaviour | Smooth scrolls to top of page |
| Visual | Circular button with upward chevron SVG |
| Transition | Fade in/out with scale transform |

---

## Design Tokens

All design values are defined as CSS custom properties on `:root` for easy theming:

### Colours

| Token | Value | Usage |
|-------|-------|-------|
| `--color-brown-dark` | `#6B4226` | Dark accents |
| `--color-brown` | `#8B5E3C` | Primary brown, About section bg |
| `--color-brown-light` | `#C4874A` | Lighter brown accents |
| `--color-gold` | `#D4A35A` | CTA buttons, badges, accents |
| `--color-gold-light` | `#e8c47a` | Hover states |
| `--color-hero-start` | `#C48A3F` | Hero gradient start |
| `--color-hero-end` | `#8B5E3C` | Hero gradient end |
| `--color-cream` | `#FDF6EC` | Light section backgrounds |
| `--color-cream-dark` | `#F5E6CC` | Slightly darker cream |
| `--color-text-dark` | `#2C1810` | Primary dark text |
| `--color-text-mid` | `#5C3D2E` | Secondary text |
| `--color-white` | `#FFFFFF` | White |
| `--color-dark-bg` | `#1A0F08` | Footer background |

### Spacing

| Token | Value |
|-------|-------|
| `--space-xs` | `8px` |
| `--space-sm` | `16px` |
| `--space-md` | `24px` |
| `--space-lg` | `40px` |
| `--space-xl` | `80px` |
| `--space-2xl` | `120px` |

### Border Radius

| Token | Value |
|-------|-------|
| `--radius-sm` | `4px` |
| `--radius-md` | `8px` |
| `--radius-lg` | `16px` |

### Shadows

| Token | Value |
|-------|-------|
| `--shadow-card` | `0 2px 12px rgba(139, 94, 60, 0.12)` |
| `--shadow-card-hover` | `0 8px 28px rgba(139, 94, 60, 0.22)` |
| `--shadow-hero-cup` | `0 20px 40px rgba(44, 24, 16, 0.35)` |

### Transition Speeds

| Token | Value |
|-------|-------|
| `--transition-fast` | `0.2s ease` |
| `--transition-base` | `0.3s ease` |
| `--transition-slow` | `0.5s ease` |

---

## Animations & Keyframes

Ten `@keyframes` animations are defined in `styles.css`:

| Animation | Duration | Usage |
|-----------|----------|-------|
| `fadeInUp` | 0.8s | Default scroll reveal — elements fade in and rise 30px |
| `fadeInLeft` | 0.8s | About section content slides in from left (-40px) |
| `fadeInRight` | 0.8s | About section image slides in from right (40px) |
| `float` | 6s (infinite) | Hero floating coffee beans — vertical bobbing |
| `pulse` | 2s (infinite) | Active hero dot — gentle scale pulse |
| `ripple` | 0.6s | Newsletter button success — expanding circle |
| `shake` | 0.5s | Form validation error — horizontal shake |
| `shimmer` | 2s (infinite) | Loader accent — horizontal shimmer |
| `rotate` | 1.5s (infinite) | Loader icon — continuous rotation |
| `scaleIn` | 0.8s | Testimonial card reveal — scale from 0.8 to 1 |

### Scroll Animation Classes

| Class | Animation Applied | Trigger |
|-------|-------------------|---------|
| `.animate-on-scroll` | `fadeInUp` | IntersectionObserver (15% threshold) |
| `.animate-left` | `fadeInLeft` | IntersectionObserver |
| `.animate-right` | `fadeInRight` | IntersectionObserver |
| `.testimonial-card` | `scaleIn` | IntersectionObserver |

Elements start with `opacity: 0` and `transform` offset, then receive `.visible` class which applies the animation.

---

## JavaScript Features

All functionality is in `script.js`, organized into 9 modules:

### Module 0 — Loading Screen

Dismisses the loading overlay after a 600 ms delay on `window.load`. Includes a fallback check if `document.readyState` is already `complete`.

### Module 1 — Scroll Animations (IntersectionObserver)

Observes elements with scroll-trigger classes. When an element enters the viewport (15% threshold, -40px root margin), it adds `.visible` and unobserves (one-time animation).

### Module 2 — Navbar Scroll Effect

Listens to `scroll` event. Adds `.navbar--scrolled` when page is scrolled past 60px (changes from transparent to solid brown background).

### Module 3 — Mobile Hamburger Menu

Toggles `.open` on the hamburger button and mobile drawer. Clicking any nav link closes the drawer.

### Module 4 — Testimonial Carousel

- Responsive slide count: 3 (desktop), 2 (tablet ≤ 1024px), 1 (mobile ≤ 768px)
- `goToSlide(index)` calculates `translateX` offset based on slide width and `slidesPerView`
- Auto-advances every 5 seconds via `setInterval`
- Dot click resets and restarts auto-advance interval
- Touch/swipe: tracks `touchstart` X position, triggers slide change on 30px+ swipe
- Window resize updates `slidesPerView` and repositions

### Module 5 — Newsletter Form Validation

- Prevents default form submission
- Validates email with regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Invalid: adds `shake` class (removed after 500 ms), red border
- Valid: adds `ripple` class to button, displays "Thanks for subscribing!" success message for 3 seconds, clears input

### Module 6 — Back-to-Top Button

Shows/hides based on 500px scroll threshold. Adds/removes `.visible` class for fade-in transition. Clicking scrolls to `(0, 0)` with smooth behaviour.

### Module 7 — Smooth Anchor Scrolling

Intercepts clicks on links starting with `#`. Scrolls to the target section with `behavior: 'smooth'` and an 80px top offset for the fixed navbar.

### Module 8 — Animated Counters

Finds all `[data-count]` elements. Uses IntersectionObserver (20% threshold) to trigger. Counts from 0 to the target value over 2 seconds using `requestAnimationFrame`. Appends the `data-suffix` attribute value after the number.

---

## Responsive Breakpoints

| Breakpoint | Target | Key Changes |
|------------|--------|-------------|
| `> 1024px` | Desktop | 3-column grids, 2-col about, 3 carousel slides |
| `768px – 1024px` | Tablet | 2-column grids, stacked about, 2 carousel slides, navbar may show hamburger |
| `< 768px` | Mobile | 1-column grids, stacked about, 1 carousel slide, hamburger menu, hero stacks vertically |

### Major Responsive Adjustments

**Navbar:** Desktop shows full horizontal links; mobile hides them behind hamburger drawer.

**Hero:** Desktop is two-column (text left, cup right); mobile stacks vertically with centred text and smaller cup image.

**Product Grid:** `repeat(3, 1fr)` → `repeat(2, 1fr)` → `1fr`.

**About Section:** Side-by-side → stacked (image below text on mobile).

**Testimonial Carousel:** `slidesPerView` adjusts dynamically: 3 → 2 → 1.

**Typography:** Font sizes scale down proportionally at each breakpoint.

---

## External Dependencies

| Resource | URL | Purpose |
|----------|-----|---------|
| Google Fonts — Playfair Display | `fonts.googleapis.com` | Display/heading typeface |
| Google Fonts — Lato | `fonts.googleapis.com` | Body text typeface |
| Pravatar | `i.pravatar.cc/150?img=*` | Testimonial avatar placeholder images |

> There are **no npm packages, build tools, or frameworks**. The entire site is vanilla HTML, CSS, and JS.

---

## Assets Inventory

### Local Images (20 files in `assets/`)

| File | Used In | Description |
|------|---------|-------------|
| `cup.png` | Hero | Signature coffee cup (central hero visual) |
| `beans.png` | Food grid | Coffee bean image |
| `bg_img_hero.png` | Food grid | Background food item |
| `coffee beans.png` | — | Bean texture reference |
| `cover.png` | Food grid | Classic Tea card |
| `Frame 4.png` | Food grid | Artisan Sandwich card |
| `image.png` | Drinks grid | Caramel Macchiato card |
| `Paper Cup Mockup.png` | Drinks grid | Choco Coffee card |
| `Paper Cup Mockup 2.png` | Drinks grid | Espresso card |
| `Paper Cup Mockup with Sleeves.png` | Drinks grid | Caffe Americano card |
| `Paper Cup Mockup with Sleeves-1.png` | Drinks grid | Caffe Latte card |
| `pc.png` | Drinks grid | Caffe Mocha card |
| `person.jpg` | Food grid | Cupcake card |
| `spilled.png` | About section | Spilled beans decorative image |
| `spreaded beans.png` | Food grid | Green Tea card |
| `1(2).png` | — | Additional asset |
| `MacBook Pro 16 inch Right View Mockup.png` | — | Device mockup |
| `MacBook Pro 16 inch Right View Mockup (1).png` | — | Device mockup variant |
| `Pro Display XDR Front View Mockup.png` | — | Display mockup |
| `Screenshot 2026-03-08 145123.png` | — | Reference screenshot |

---

## Git Repository

- **Remote:** `https://github.com/Prathamesh-tech-eng/cafe-website.git`
- **Branch:** `main`
- **Commit History:**
  1. `refactor: extract all CSS into styles.css`
  2. `refactor: extract all JS into script.js`
  3. `refactor: rewrite index.html as clean HTML-only`
  4. `enhance: polish visual design and animations`

---

*Generated for the Sweet Cafe project — vanilla HTML/CSS/JS coffee shop landing page.*
