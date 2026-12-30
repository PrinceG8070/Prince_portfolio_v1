# Implementation plan (rebuild)

| Phase | Work | Done when |
|---|---|---|
| 0. Assets | Make or license your own character, icons, videos, copy | Asset list from DESIGN_SPEC.md is covered |
| 1. Foundation | Next.js, `tokens.css`, fonts, header, menu, footer | Matches reference shots; works by keyboard |
| 2. Content | Data files with schema checks | Build fails on bad content |
| 3. Pages | Home, work, case study, other routes | All render from data |
| 4. Click motion | Avatar popup, burst, loader, menu (MOTION_SPEC A) | Timings match; popup travels from the avatar every time |
| 5. Scroll motion | Reveals, header, wave, falling characters, pinned statement (B–D) | Mobile and reduced-motion fallbacks work |
| 6. Release | Tests, accessibility, performance | TEST_PLAN.md exit criteria met |
