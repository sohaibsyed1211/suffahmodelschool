# AGENTS.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## What this repo is
A multi-page static website (plain HTML/CSS/vanilla JS) for “Suffah Model School”. There is no build step and no framework-specific tooling in this repo.

## Common commands
### Run locally
You can open `index.html` directly in a browser, but using a local server avoids browser restrictions and matches real hosting behavior.

Python (from `README.md`):
```sh
python -m http.server 5500
```
Then open `http://localhost:5500/`.

Node (from `README.md`):
```sh
npx serve .
```

### Build / lint / tests
No build, lint, or automated test tooling is configured in this repository.

## High-level architecture
### Pages
Top-level `*.html` files are the pages (e.g. `index.html`, `about.html`, `academics.html`, `reviews.html`, `gallery.html`, `contact.html`, plus `404.html`).

Each page is self-contained and duplicates common layout (header/nav/footer). When changing global UI (nav links, phone number, footer text, language toggle button, etc.), you typically need to update multiple HTML files.

### Shared styling
Global styles live in `assets/css/styles.css` and are loaded by every page.

Notable conventions:
- Layout utilities/classes used throughout: `.container`, `.card`, `.grid`, `.span-*`.
- Responsive navigation is driven by CSS and the `data-open` attribute on the nav element.

### Shared client-side behavior
All pages load `assets/js/main.js`.

Key behaviors and the DOM hooks they depend on:
- Language toggle
  - Toggle button: `[data-lang-toggle]`
  - Implementation: sets `<html data-lang="en|te">` and `<html lang="en|te">`
  - Content is duplicated in markup using `.en` and `.te` classes; CSS shows/hides based on `html[data-lang]`.
  - Persistence: `localStorage` key `sms_lang`.
- Mobile navigation
  - Toggle button: `[data-nav-toggle]`
  - Nav container: `[data-nav]`
  - JS sets `data-open` and `aria-expanded`.
- Footer year
  - Element: `[data-year]`.
- Contact form (demo-only)
  - Form: `[data-contact-form]`
  - Status text: `[data-form-status]`
  - Stores submitted entries to `localStorage` key `sms_contact_messages` (no backend).

When editing the shared header/nav markup, keep these data-attributes in sync or the JS features will silently stop working.

### SEO / metadata
- `robots.txt` references `Sitemap: /sitemap.xml`.
- `sitemap.xml` currently uses `https://example.com/...` and should be updated to the real deployed domain.
- `index.html` includes JSON-LD (`application/ld+json`) describing the organization.
