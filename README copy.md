# atlantics-am-landing

Landing page for Atlantics: landing pages, online stores & payments, AI integrations and chatbots.
Built with [Astro](https://astro.build) as a static site in three languages.

| URL    | Language            |
| ------ | ------------------- |
| `/`    | Armenian (default)  |
| `/en/` | English             |
| `/ru/` | Russian             |

## Develop

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview
npm run check     # type check
```

## Where things live

| What                                   | File                                  |
| -------------------------------------- | ------------------------------------- |
| All page copy (per language)           | `src/i18n/en.ts`, `hy.ts`, `ru.ts`    |
| Prices (AMD)                           | `src/config.ts` → `prices`            |
| Section images, client logos, email    | `src/config.ts`                       |
| Service mockups (coded illustrations)  | `src/components/visuals/`, text in `visuals` in `src/i18n/*.ts` |
| Colors and fonts                       | `src/styles/global.css` (`:root`)     |
| Logo                                   | `public/logo.png` (`src/components/Logo.astro`) |
| Favicons, touch icon, share image      | `public/` (sources in `incoming/`)    |
| Page section order                     | `src/components/Landing.astro`        |

`en.ts` defines the shape of the copy; TypeScript flags any key missing from `hy.ts` or `ru.ts`.

## Forms and analytics

Both are configured with environment variables (`.env` locally, Vercel → Project → Settings →
Environment Variables in production). See `.env.example`.

| Variable               | What it does                                                                 |
| ---------------------- | ---------------------------------------------------------------------------- |
| `PUBLIC_WEB3FORMS_KEY` | Form submissions are emailed via [Web3Forms](https://web3forms.com). Without it, the visitor's email client opens instead. |
| `PUBLIC_GA_ID`         | Google Analytics 4 measurement ID. Without it, no analytics script is loaded. |

Analytics events: `form_open` (a form dialog was opened) and `generate_lead` (a form was sent),
both with `form_type` = `phone` or `inquiry`.

## Deploy (Vercel)

Import the GitHub repo in Vercel; it detects Astro and needs no extra config. Add the two
environment variables above, then add the `atlantics.am` domain under Project → Domains.
