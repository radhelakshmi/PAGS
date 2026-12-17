# Princess Anshi Girls' School — Premium Edition 3.0

A responsive concept website for a proposed future school. The website clearly presents 2040 as an aspirational target, not a confirmed opening date or an operating institution.

## Features
- Responsive navigation and premium navy, blush-pink, ivory and antique-gold visual system.
- Original school emblem and hero poster displayed from `public/images/`.
- Live India date and digital clock (Asia/Kolkata).
- Live countdown to 1 January 2040, labelled as an aspirational vision target.
- Illustrated school-life gallery using fictional student characters (not real student photographs).
- Separate cards for the school's dream, values, academics, campus concept and timeline.
- Founder declaration and future contact placeholder.

## Run locally
Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## GitHub Pages
This project is configured for the repository name `PAGS` using `base: '/PAGS/'` in `vite.config.js`. Keep this value if the repository remains `PAGS`.

The included workflow at `.github/workflows/deploy.yml` installs dependencies, builds the Vite project and deploys `dist` to GitHub Pages. In repository Settings → Pages, set the source to **GitHub Actions**.

## Image files
- `public/images/school-logo.png`
- `public/images/hero-poster.png`
- `public/images/school-life-illustrations.png`

The gallery uses four crops from the generated illustration collage.

## Important note
This is a future-facing concept website only. It does not claim that the school has been established, approved, affiliated, or opened for admissions. Any actual school project will require appropriate feasibility work, professional planning and applicable permissions.


## Search, sharing and brand identity
- Search metadata includes a descriptive page title, summary, canonical URL and index/follow directives.
- Open Graph and Twitter metadata use the original `hero-poster.png` for rich link previews.
- Browser, Android and Apple touch icons are generated from the original `school-logo.png`.
- JSON-LD structured data identifies the website and publisher while clearly describing the project as a proposed future-school vision.
- `public/robots.txt` and `public/sitemap.xml` are included for crawler discovery.

## Publishing note
The canonical URL and absolute sharing/sitemap URLs are configured for:
`https://radhelakshmi.github.io/PAGS/`

If the GitHub account or repository name differs, update those URLs in `index.html`, `public/robots.txt` and `public/sitemap.xml`, and update `base` in `vite.config.js` to match the repository path.

Search engines decide when to recrawl and display favicons; changes may take time and cannot be guaranteed immediately. Social platforms may cache an older link preview.
