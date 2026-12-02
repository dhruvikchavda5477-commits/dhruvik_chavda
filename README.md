# Dhruvik Chavda — Developer Portfolio

Personal developer portfolio for **Dhruvik Chavda** — Full-Stack Developer (MERN, Next.js & Shopify App Developer).

Built with Next.js App Router, TypeScript (`strict: true`), Tailwind CSS v4, `shadcn/ui`-style Radix primitives, `next-themes`, `motion` (`prefers-reduced-motion` aware), `cmdk` (`Cmd+K` / `Ctrl+K`), Zod + React Hook Form, and Resend.

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Add Your Resume PDF (Important)

Drop your compiled 1-page Overleaf resume PDF into the `public/` folder with this exact filename:

```text
public/Dhruvik_Chavda_Resume.pdf
```

All **Download Resume** buttons across the Hero, Navbar, Contact section, and `Cmd+K` Command Palette link directly to `/Dhruvik_Chavda_Resume.pdf`.

## Updating Content

All portfolio data is modularized in `src/data/` and re-exported through `src/data/portfolio.ts`:

- `src/data/profile.ts` — Personal info, stats, links, education, and GDG/DSC leadership
- `src/data/experience.ts` — Career timeline (Webrex, Aipxperts Technolabs, Satva Solutions)
- `src/data/projects.ts` — 5 case studies (BigQuery Pipeline, ChatGPT Feed, Synto, WagePunch, Kovax)
- `src/data/skills.ts` — Categorized technical skills
- `src/data/notes.ts` — Engineering write-ups

## Environment Variables

Copy `.env.example` to `.env.local`:

```env
# Optional: Get a free API key at https://resend.com (3,000 emails/month free)
RESEND_API_KEY=
CONTACT_TO_EMAIL=dhruvikchavda5477@gmail.com
CONTACT_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
NEXT_PUBLIC_SITE_URL=https://dhruvikchavda.vercel.app
```

> **Graceful Fallback:** If `RESEND_API_KEY` is omitted, `/api/contact` returns a clean `503` response and the UI automatically presents a direct `mailto:` and Copy Email fallback without crashing.

## Free Vercel Deployment (Hobby Tier)

1. Push this repository to GitHub.
2. Import the repository at [vercel.com](https://vercel.com) on the Hobby (free) plan.
3. Add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `NEXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables**.
4. Deploy — automatic HTTPS, dynamic OpenGraph image (`/opengraph-image`), `robots.txt`, and `sitemap.xml` are generated out of the box.
