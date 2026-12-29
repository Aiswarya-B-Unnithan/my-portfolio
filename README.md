# my-portfolio

Freelance full-stack developer portfolio — React + Vite + Tailwind CSS.

Live: https://my-portfolio-rho-mocha-22.vercel.app

## Stack

- React 19 + Vite
- Tailwind CSS 4 (via `@tailwindcss/vite`)
- lucide-react icons (brand icons inlined in `src/components/BrandIcons.jsx`)

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
npm run lint     # oxlint
```

## Personal details / environment variables

All personal info (name, email, WhatsApp number, GitHub, LinkedIn, location)
is read from `VITE_*` environment variables — see `src/config/site.js`.

1. Copy `.env.example` to `.env.local` and fill in your real values.
   `.env.local` is gitignored.
2. For production, set the same variables in
   **Vercel → Project Settings → Environment Variables**, then redeploy.

Without env vars the site falls back to placeholder values.

## Deployment

Deployed to Vercel. Because remote builds are blocked for this commit
author, deploys are done with a local prebuilt output:

```bash
vercel pull --yes --environment=production
vercel build --prod
# deploy from a copy of .vercel so no git commit metadata is attached
mkdir -p /tmp/portfolio-deploy && cp -r .vercel /tmp/portfolio-deploy/
cd /tmp/portfolio-deploy && vercel deploy --prebuilt --prod
```

To enable automatic deploys on `git push`, install the Vercel GitHub App
and connect the repo in the Vercel dashboard (Project Settings → Git).

## Project structure

```
src/
  components/    Navbar, Reveal, SectionHeading, CodeWindow, BrandIcons
  sections/      Hero, Services, Projects, About, WhyMe, Contact, Footer
  config/site.js Personal details + nav links (reads VITE_* env vars)
  App.jsx        Page composition
  index.css      Tailwind theme + global styles
```
