# WebToGrowth

Premium marketing site for the WebToGrowth digital studio — Next.js 16, TypeScript, Tailwind CSS 4.

## Scripts

```bash
npm install
npm run dev
npm run build
npm start
```

## Configure

Copy `.env.example` to `.env.local` and set phone, WhatsApp, domain, Google Analytics, Search Console, and Meta Pixel.

Leads currently log to the server console from `src/app/actions/lead.ts`. Wire that function to email, CRM, or WhatsApp Cloud when you deploy.

## Deploy

Any Node host that supports Next.js (Vercel, AWS Amplify, a Docker Node image). Attach a custom domain and SSL at the host. The app is HTTPS-ready and ships `sitemap.xml` plus `robots.txt`.
