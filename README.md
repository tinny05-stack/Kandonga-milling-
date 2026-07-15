# KANDONGA Milling Company — Corporate Website

A complete, production-quality static website built for a milling company, using
only HTML5, CSS3 and vanilla JavaScript — no frameworks, no libraries, no backend.

## Project Overview

This project is a 6-page corporate website for **KANDONGA Milling Company**, a
fictional (but realistically written) maize, wheat and rice milling business
based in Dar es Salaam, Tanzania. It includes a sticky-nav homepage with a hero
slider, animated statistics, a production-process breakdown, a full product
catalog, a filterable masonry gallery with lightbox, a quality-assurance page
with an FAQ accordion, and a contact page with a validated enquiry form and
embedded map.

All copy, testimonials, team bios, timeline entries and FAQs are original
written content — no Lorem Ipsum.

## Folder Structure

```
milling-company/
│
├── index.html            Homepage
├── about.html             Company story, mission, team, timeline
├── products.html          Full product catalog with quote buttons
├── gallery.html            Filterable masonry gallery + lightbox
├── quality.html            Quality process, certifications, FAQs
├── contact.html            Contact info, map, validated form
│
├── css/
│   ├── style.css          Design tokens, layout, components
│   ├── responsive.css     Breakpoints for laptop/tablet/mobile
│   └── animations.css     Keyframes + scroll-reveal utilities
│
├── js/
│   ├── main.js            Navbar, mobile menu, reveal, counters, forms
│   ├── slider.js          Homepage hero carousel
│   └── gallery.js         Gallery filtering + custom lightbox
│
├── images/
│   ├── hero/               3 hero slider backgrounds
│   ├── products/           8 product images
│   ├── gallery/             16 categorized gallery images
│   ├── factory/             Factory overview images
│   ├── team/                4 management team photos
│   ├── icons/                (inline SVGs are used site-wide; reserved for future icon assets)
│   └── logo.png
│
├── assets/
│   ├── brochure.pdf         Company brochure
│   ├── catalog.pdf          Product catalog
│   └── favicon.ico
│
└── README.md
```

> **Note on images:** All imagery in this build is generated, brand-colored
> placeholder artwork (gradient photography-style graphics) so the project
> works fully offline with zero external dependencies. Swap the files inside
> `images/` (keeping the same filenames, or updating the `src` attributes) with
> real photography before going live.

## How to Run

No build tools, servers, or installation required.

1. Unzip the project.
2. Open `index.html` directly in any modern browser (double-click it, or
   right-click → Open With → your browser).
3. Navigate the site using the top menu — every link is relative, so the whole
   folder can also be uploaded as-is to any static web host (Netlify, GitHub
   Pages, cPanel, S3, etc.) with zero configuration.

## Customization Guide

**Brand colors** — all colors are defined once as CSS custom properties at the
top of `css/style.css` under `:root`. Change `--color-primary`,
`--color-secondary`, etc., and the whole site updates.

**Fonts** — Poppins (headings) and Open Sans (body) are loaded from Google
Fonts in the `<head>` of every page. Swap the `<link>` tag and the
`--font-heading` / `--font-body` variables to change typefaces.

**Content** — every page is plain, well-commented HTML. Section boundaries are
marked with `<!-- ===== SECTION NAME ===== -->` comments for quick navigation.

**Products** — to add or remove a product, duplicate a `.product-card` block
in `products.html` (and optionally `index.html` for featured items) and update
the `data-quote` attribute so the "Request Quote" button pre-fills the correct
subject line on the contact form.

**Gallery** — add new photos by duplicating a `.masonry-item` block in
`gallery.html` with the appropriate `data-category` attribute; the filter
buttons and lightbox work automatically with no JS changes needed.

**Statistics counters** — update the `data-count` attribute on any
`.stat-number` element in `index.html`; the counters animate to that value the
first time they scroll into view.

**Contact form** — `contact.html`'s form is validated entirely client-side in
`js/main.js`. Since this is a static site with no backend, connect the form to
a service such as Formspree, Netlify Forms, or your own endpoint by adding an
`action` attribute and adjusting the submit handler.

**WhatsApp button** — update the phone number in the `href="https://wa.me/..."`
link found near the bottom of every page.

## Browser Support

Tested and working in the current versions of:

- Google Chrome
- Mozilla Firefox
- Microsoft Edge
- Safari (desktop & iOS)
- Samsung Internet / Chrome for Android

The site uses modern but broadly supported CSS (CSS Grid, custom properties,
`clamp()`, `aspect-ratio`) and vanilla JS (`IntersectionObserver`,
`requestAnimationFrame`). No polyfills are included; for support of Internet
Explorer or very old browsers, additional fallbacks would be required.

## Performance & Accessibility Notes

- Images use `loading="lazy"` outside the hero/above-the-fold area.
- All interactive elements have visible focus states and `aria-label`s.
- Animations respect `prefers-reduced-motion`.
- Semantic HTML5 elements (`<header>`, `<nav>`, `<main>` implied by sections,
  `<footer>`, `<article>`) are used throughout for SEO and screen readers.

---

© 2026 KANDONGA Milling Company Ltd. Built as a static HTML/CSS/JS demonstration
project.
