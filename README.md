# lemonzi.me

Personal website of **Quim Llimona** — migrated from WordPress.com to a lean, zero-dependency static site hosted on GitHub Pages.

## Structure

- Pure semantic HTML, Vanilla CSS (`assets/css/style.css`), and lightweight Vanilla JS (`assets/js/site.js`).
- All photos, thumbnails, and PDFs are bundled locally under `assets/uploads/` and `assets/thumbs/` — no external WordPress.com dependencies remain.
- Original URLs are preserved (`/projects/...`, `/publications/`, `/photography/`, `/music/`, `/resume/`, `/blog/`, `/YYYY/MM/DD/<slug>/`, `/contact/`).
- Includes automatic light/dark mode (`color-scheme: light dark`), cross-document view transitions, responsive WebP gallery thumbnails, a native `<dialog>` photo lightbox, and SoundCloud/YouTube embeds.

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
