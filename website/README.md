# AI consulting website (EN + DE)

Built with [Astro](https://astro.build) + TypeScript + plain CSS. English lives at `/`, German at `/de/`.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Where to change things

| What | File |
|---|---|
| Brand name, Cal.com link (`calLink`), email, Supabase URL + publishable key | `src/config.ts` |
| All English text | `src/i18n/en.ts` |
| All German text | `src/i18n/de.ts` |
| Colours, fonts, spacing | `src/styles/global.css` (`:root` variables) |
| Page sections | `src/components/*.astro` |
| Your domain (canonical + hreflang) | `astro.config.mjs` → `site` |

Founder photos: put images in `public/team/` and set `photo: '/team/name.jpg'` in both dictionaries.

## Consultation form

`/consultation` (and `/de/consultation`) saves each submission straight into Supabase. Set `supabaseUrl` and `supabaseKey` (the publishable key) in `src/config.ts`; no `.env` is needed. After a successful submit, visitors see your booking link. Setup: `../supabase/README.md`. n8n then fetches new requests whenever you run it: `../n8n/README.md`.

## Before launch

- [ ] Replace `[BRAND]` and `[Co-founder name]`
- [ ] Set `calLink` in `src/config.ts` to your Cal.com event (e.g. `axit-patel/30min`)
- [ ] Write Impressum + Datenschutzerklärung (`src/components/Legal.astro`)
- [ ] Native speaker review of `de.ts`
- [ ] Co-founder confirms the Apple wording is allowed
- [ ] Set `site` in `astro.config.mjs` to your domain

## Deploy (free)

Push to GitHub, then import the repo in **Vercel** or **Netlify** — they detect Astro automatically.
Build command `npm run build`, output folder `dist`.

Fonts are self-hosted (no Google Fonts CDN), so no cookie banner is needed for fonts.
