# Tarun Vaseekaran — Portfolio

A recruiter-facing engineering portfolio focused on AI platforms, backend systems, and full-stack developer tools. The site presents professional experience, an accessible resume, and detailed case studies for IncidentIQ and Risk Radar.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Content stored in typed TypeScript modules
- Vercel-ready deployment

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

## Project structure

- `app/` — routes, metadata, sitemap, robots, and global styles
- `components/` — reusable navigation, cards, architecture visuals, and calls to action
- `content/` — typed profile, projects, experience, education, and skills
- `lib/` — shared site URL utility
- `public/resume.pdf` — downloadable resume

## Updating content

Edit files in `content/` rather than page components. Project pages are generated from `content/projects.ts`; a new project needs a unique slug and the complete typed project record. Replace `public/resume.pdf` to update the downloadable resume.

The production origin is inferred from Vercel automatically. For another host, copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the canonical URL.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import it from the Vercel dashboard.
3. Keep the detected Next.js defaults.
4. Optionally set `NEXT_PUBLIC_SITE_URL` to the final custom domain.
5. Deploy. Pull requests will receive preview deployments and pushes to the production branch will deploy automatically.

No database, authentication, analytics, or contact-form service is required.
