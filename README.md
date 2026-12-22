# Hemant Verma — Developer Portfolio

A production-quality, dark-themed engineering portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Motion**, and **Lucide icons**.

Content is derived from public repositories under [github.com/He-maxed](https://github.com/He-maxed) and verified profile information. No fabricated metrics, employers, or features.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production static build |
| `npm run start` | Serve production build |
| `npm run typecheck` | TypeScript check |
| `npm run cv` | Regenerate `public/Hemant-Verma-CV.pdf` from `scripts/generate-cv.mjs` |

## Structure

- `src/app/` — App Router pages (`/`, `/projects`, `/projects/[slug]`, `/about`, `/contact`, `/cv`), `sitemap.ts`, `robots.ts`, `not-found.tsx`
- `src/data/profile.ts` — verified biography, education, experience, certifications, skills, links
- `src/data/projects.ts` — typed case studies for all 7 authored repositories
- `src/components/` — header, footer, cards, filters, architecture diagrams, ECG schematic, contact copy control, reveal animation
- `scripts/generate-cv.mjs` — generates the factual, downloadable CV PDF
- `public/` — CV PDF, repository screenshots, Open Graph image

## Environment variables

Only one optional public variable is used — no secrets are required:

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata and sitemap. Vercel's `VERCEL_URL` is used automatically if unset. Set this when connecting a custom domain. |

Add it in **Vercel → Project → Settings → Environment Variables** for Production (and Preview if desired), then redeploy.

## Deploy to Vercel (Hobby / Free)

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework Preset: **Next.js** (auto-detected). Build Command: `npm run build`. Output Directory: `.next`.
4. Optionally set `NEXT_PUBLIC_SITE_URL` to your Vercel URL or custom domain.
5. Click **Deploy**. Every push to the default branch triggers an automatic production deployment; pull requests get preview deployments.

### CLI alternative

```bash
npm i -g vercel
vercel login
vercel link
vercel env add NEXT_PUBLIC_SITE_URL production
vercel --prod
```

## Connect a custom domain later (no paid services required)

1. In Vercel: **Project → Settings → Domains → Add Domain**, enter your domain.
2. At your DNS provider, add the records Vercel displays:
   - `A` record `@` → `76.76.21.21` (apex), **or**
   - `CNAME` record `www` → `cname.vercel-dns.com`
3. Set `NEXT_PUBLIC_SITE_URL=https://your-domain.com` in Vercel environment variables and redeploy so canonical URLs, Open Graph URLs, and `sitemap.xml` use the custom domain.
4. Vercel provisions a free TLS certificate automatically. Domain registration itself is purchased separately from a registrar; the Vercel Hobby plan adds no cost.

## Accuracy notes

- `TACTICAL-WAR-GAME` and `WDAS` were not found under `He-maxed` at the time of research (HTTP 404), so they are not represented on the site.
- `TaskFlow-AI` priority model results come from a synthetic demonstration dataset and are labelled as such.
- Polar H10 Android projects are research/engineering software, not certified medical devices.
- `laughing-carnival` and `KAIBOT` are labelled explicitly as exploratory prototypes.
