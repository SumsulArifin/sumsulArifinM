# Sumsul Arifin — Business & Technology Portfolio

Next.js (App Router), TypeScript, Tailwind CSS. Built from [spec.md](spec.md).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # contact validation and rate limit
npm run build
```

## Edit content
Everything is in `src/data/content.ts`. Add `profile.linkedin`, and `live`, `repo`, `image` on a project; empty values are hidden.

## Contact form
Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`. Without it the form asks visitors to email instead.
Spam protection is a honeypot plus a per-instance rate limit.

## CV
The download button serves `public/documents/Sumsul-Arifin-CV.pdf`. Replace that file to update the CV.

## Deploy
Import the repo into Vercel and add the two environment variables. The site URL is `profile.url`.

## Differences from the spec
- One page with anchor navigation, not separate routes.
- CSS, IntersectionObserver and native `<details>` instead of Framer Motion, GSAP and shadcn/ui.
- Native form validation plus Zod on the server instead of React Hook Form.
- No database, so no Prisma.
- Emerald and lime palette with Bricolage Grotesque and Figtree instead of the spec's blue (colours are at the top of `src/app/globals.css`).
