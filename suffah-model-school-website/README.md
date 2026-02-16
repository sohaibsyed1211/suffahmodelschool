# Suffah Model School Website

A professional, responsive, modern static website for **Suffah Model School (సుఫ్ఫః మోడల్ పాఠశాల)**.

## Pages
- `index.html` (Home)
- `about.html`
- `academics.html`
- `reviews.html`
- `gallery.html`
- `contact.html`

## Features
- Clean school-friendly theme (soft blue/green/white)
- Mobile-friendly responsive layout
- Accessible navigation and content (skip link, focus styles)
- English / Telugu toggle (persists using `localStorage`)
- SEO basics: `robots.txt`, `sitemap.xml`, metadata, JSON-LD on Home page

## Run locally
This is a static site. You can open `index.html` directly, but a local server is recommended.

### Option A: Python (if installed)
```sh
python -m http.server 5500
```
Then open `http://localhost:5500/`.

### Option B: Node (if installed)
```sh
npx serve .
```

## Deployment
Upload the folder contents to any static host (GitHub Pages, Netlify, Vercel static, etc.).

After you deploy:
- Update `sitemap.xml` to use your real domain (it currently uses `https://example.com`).

## Notes
- The contact form is a demo form (no backend); it stores messages locally in the browser.
- The public listing status shows the school as **Temporarily Closed**; the site displays this notice.
