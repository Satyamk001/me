This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started
 
First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Portfolio analytics

Without a measurement ID, production builds load no analytics and show no prompt.
During `npm run dev`, the banner offers a local preview. Accept it, try the
portfolio, and inspect the events in your browser console with
`window.dataLayer?.map(entry => Array.from(entry))`. This preview loads no
Google script and remembers its preference separately from real analytics.
Change your choice on `/privacy`.

### Production setup

1. The Netlify production context in `netlify.toml` sets `NEXT_PUBLIC_GA_ID`
   for the **portfolio** web stream at `https://satyamkumar.site`. This public
   measurement ID loads GA4 directly after consent. Keep Tag Manager off this
   page to avoid deploying a second copy of the Google tag.
2. In the stream's Enhanced measurement settings, turn off **Page changes based
   on browser history events** under Page views. The app sends page views for
   route changes itself. Carousel and dialog changes use browser history too.
   Disable outbound clicks and file downloads if you only want the custom events
   below. Leave advertising features and Google signals disabled.
3. After deploying, accept analytics and check the [GA4 Realtime report](https://analytics.google.com/).
   Register event-scoped
   custom dimensions in Admin → Custom definitions to break down events by
   `project`, `skill`, `family`, `placement`, `method`, `platform`, `section_name`
   or `side`. Consider marking `resume_download` and `contact_click` as key events.

| Events | What they measure |
| --- | --- |
| `page_view`, `section_click` | Pages viewed and navigation links clicked |
| `project_open`, `project_demo`, `case_study` | Explicit project selection, demo and case study opens |
| `skill_select`, `skill_filter`, `id_card_flip` | Skills, filter families and ID card sides |
| `resume_download`, `contact_click`, `social_click`, `email_copy` | Resume, email, phone and social link clicks, and successful email copies |

These events measure actions on the site. A Resume click does not confirm the
file was saved, and a contact click does not confirm a message was sent.

### Check consent locally

With the dev server running, use `node scripts/check-analytics.mjs http://127.0.0.1:3000`.
Set `BROWSER_CHANNEL=msedge` to use installed Edge instead of Playwright Chromium.
Add `--tagged` when testing a build with a measurement ID. The check intercepts
external requests and substitutes an empty script for the Google tag.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
