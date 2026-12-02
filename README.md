# ShipYard

A static product catalog for coastal and everyday gear, built with Next.js.

## Live site

[https://swarit-soni.github.io/shipyard/](https://swarit-soni.github.io/shipyard/)

## Lighthouse performance

**97/100** on Lighthouse Performance (Mobile), measured on the live site on
December 2, 2026.

![Lighthouse Mobile report showing a Performance score of 97](artifacts/lighthouse-mobile.png)

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000/shipyard/](http://localhost:3000/shipyard/).

## Build and deploy

```bash
npm run build
```

The static site is generated in `out/`. GitHub Actions deploys that directory
to GitHub Pages when changes are pushed to `main` or the deployment branch.
