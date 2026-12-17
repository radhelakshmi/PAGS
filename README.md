# Princess Anshi Girls' School — Premium Edition 2.0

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
