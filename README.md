# UDHBHAV 2K27 · Desi Renaissance

Vidya Jyothi Institute of Technology, Hyderabad. Sports and Cultural events run on both festival days. Dates and registration are pending.

Canonical collaboration repository: https://github.com/chvarshith25-bit/Udbhav

## Development

Node 20.19+ or 22.12+ is required; verified with Node 24.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

The homepage lives in src/festival and src/pages/HomePage.jsx. Media and font licences are in public/festival. The ticket buttons link to /sports and /cultural. For deployment, serve static assets directly and rewrite client routes to index.html.

See PROJECT_BRIEF.md and DESIGN_SYSTEM.md for the current direction. Earlier implementations are documented in docs/SESSION_HISTORY.md.
