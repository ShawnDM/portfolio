# Shawn Dela Masa — Portfolio

Personal portfolio site. Built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Editing content

All copy lives in `src/data/portfolio.ts` — name, headline, builds, career,
toolkit, and contact links. Edit that file and push; the page updates itself.

## Deploy

Pushing to `master` (or `main`) runs `.github/workflows/deploy.yml`, which
builds the site and publishes it to GitHub Pages. In the repository settings,
**Pages → Source** must be set to **GitHub Actions**.
