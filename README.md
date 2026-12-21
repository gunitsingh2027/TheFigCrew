# The Fig Crew — website

Marketing site for The Fig Crew (thefigcrew.com), built with **Next.js (App Router) + TypeScript** and exported as a static site.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
npm start        # serve out/ locally
```

## Where things live

- `app/` — one folder per page (`about/`, `services/`, `contact/` …); `app/page.tsx` is the home page
- `app/[slug]/` + `content/notes/` — Founder Notes articles, served at `/note-…/`
- `components/site/` — header, drawer menu, footer, preloader and page-transition curtain
- `components/brand.tsx` — logo, bloom, spark and ring marks; `components/icons.tsx` — Lucide icons
- `lib/motion/` — GSAP + ScrollTrigger and Lenis: smooth scroll, reveals, pinned sections, page transitions, cursor; plus the diagnostic, booking, newsletter and careers forms
- `styles/` — brand tokens (`site.css`) and page styles (`pages.css`); Figtree is self-hosted in `public/fonts/`
- `public/` — images, fonts, `CNAME`, and small redirect pages for old URLs (`/about.html`, `/service/web-design/` …)

## Forms

Set `FORM_ENDPOINT` (in `lib/site.ts`, or `NEXT_PUBLIC_FORM_ENDPOINT` at build time) to a form service URL to receive submissions. Without it, forms fall back to a pre-filled email to hello@thefigcrew.com.

## Hosting and deploying

Source code lives on the `dev` branch. GitHub Pages serves the built site from the `main` branch (root).

To publish, from `dev` with everything committed:

```bash
npm run deploy
```

It builds `out/` and pushes it to `main`; GitHub Pages picks it up within a minute or two.

Alternative: if a repo admin sets **Settings → Pages → Source** to **GitHub Actions**, run the "Deploy to GitHub Pages" workflow (`.github/workflows/deploy.yml`) instead. The `out/` folder also works on Netlify, Vercel or any static host.
