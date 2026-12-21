# Princess Anshi Girls' School — Royal Institutional Vision Edition

A responsive, future-facing concept website for a proposed girls' school with an aspirational Vision 2040. It does not claim that the institution is currently established, approved, affiliated, staffed or open for admissions.

## Included experience
- Royal Navy, Blush Pink, Ivory and Antique Gold design system.
- Original school emblem and hero poster from `public/images/`.
- Responsive navigation, India date/time and Vision 2040 countdown.
- Story, values, academic journey, school-life illustrations and founder declaration.
- Interactive three-floor campus explorer:
  - Ground: reception, assembly / multipurpose hall, Pre-Nursery, Nursery, LKG, UKG, administration and first-aid concept.
  - First: Classes I–III, library, art, music and activity rooms.
  - Second: Classes IV–V, computer lab, indoor sports and specialist learning rooms.
- Every-floor essentials: girls' washrooms, safe drinking water, handwashing, accessibility and emergency-route planning.
- Girls' safety and well-being principles, including female faculty preference, child protection, visitor controls, health, hygiene, transport and emergency preparedness.
- Future Queens and parents welcome section.
- Public total page-view counter powered by CounterAPI.com. The counter is third-party hosted and counts recorded page views according to its service rules; it is not a verified count of unique people.
- SEO metadata, Open Graph preview, favicon assets, JSON-LD, robots.txt and sitemap.xml.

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
The Vite base path is `/PAGS/`. Keep this value while the repository remains `radhelakshmi/PAGS`. In repository Settings → Pages, select **GitHub Actions**.

## Important planning note
All campus floors, rooms, staffing arrangements and safety systems are proposals for future planning. Actual construction and operation require professional architectural, structural, fire, sanitation, accessibility and education-sector review, required permissions, suitable staffing and compliance with applicable rules. The website must be updated as plans become confirmed.

## Visitor counter
The public counter uses CounterAPI.com's embed service with the namespace `radhelakshmi.github.io` and the shared key `pags-total-visitors`. The counter depends on that third-party service and may not load if the service is unavailable or changes its embed behavior. It counts page views, not necessarily unique visitors.


## Supabase visitor counter

The homepage visitor counter uses the existing Supabase project's `pags_record_visit` and
`pags_get_total_visits` RPC functions. It records one visit per browser tab session using
`sessionStorage`; this is a session-based visit estimate, not a verified count of unique people.
Only the Supabase publishable key is used in the browser. Never place a `service_role` or secret
key in this public repository.


## Premium Edition additions
- Full-width horizontal hero poster with school name and introduction beneath it.
- Queen Pri-Anshi Education Society profile and proposed parent-organisation relationship.
- Seven proposed leadership cards with names and designations.
- Founder declaration and personal message displayed vertically, not side-by-side.
- Dedicated `vision.html` Vision 2040 page with vision, mission, eight pillars, educational philosophy and roadmap.
- All organisation and leadership details are labelled as proposed; no registration or legal appointment is claimed.
