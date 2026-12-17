# Princess Anshi Girls' School — Website

Responsive React + Vite website for a proposed future school and founder's vision.

## Run locally
Requires Node.js 18+.
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## GitHub Pages
1. Open `vite.config.js`.
2. Change `base: '/'` to `base: '/YOUR-REPOSITORY-NAME/'`.
3. In GitHub, open Settings → Pages → Build and deployment → Source: GitHub Actions.
4. Add the workflow in `.github/workflows/deploy.yml` (already included).
5. Push the project files to the repository's main branch.

## Edit content
- `src/App.jsx`: all text and page sections.
- `src/styles.css`: colours and layout.
- The top rectangular hero poster and school emblem are created with HTML/CSS/SVG icons in React; no campus photographs or extra image bundles are required.

## Important status
This is a concept website for a proposed institution. The year 2040 is an aspirational target, not a confirmed opening date. Anshika's role as the founder's hoped-for future daughter, the school's First Princess, first student and hoped-for opening-ceremony guest is described as a personal future vision, not a confirmed event. The site does not claim the school is established, approved, operating or accepting admissions.
