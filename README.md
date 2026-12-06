# Manzi Olivier — Portfolio

Personal portfolio for **Manzi Olivier**, a full-stack developer and team leader at the University of Rwanda.

It presents the completed **100-project roadmap**: 100 numbered milestones across **102 public repositories** and **5 build phases**, with a filterable/searchable project grid, a featured HealthBridge Connect card, and links to every repository.

## Live

- **GitHub Pages:** https://manzi-ol.github.io/manzi-olivier-portfolio/
- **Source:** https://github.com/Manzi-ol/manzi-olivier-portfolio
- **Original Vercel URL:** https://manzi-olivier-portfolio.vercel.app/ (still shows the older 21-project version until that account's 2FA is recovered)

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

GitHub Pages (static export):

```bash
npm run deploy:pages
```

This builds with `NEXT_EXPORT=1` and `NEXT_BASE_PATH=/manzi-olivier-portfolio`, then force-pushes `out/` to the `gh-pages` branch.

Vercel (root domain) still works with a normal build:

```bash
vercel --prod
```

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS
