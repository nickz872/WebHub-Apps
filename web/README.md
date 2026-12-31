# WebHub Apps (new site)

The next version of [webhubapps.com](https://www.webhubapps.com), built with Next.js, TypeScript and Tailwind CSS. Data will come from Supabase; hosting is on Vercel. The roadmap is in [`../docs/ROADMAP.md`](../docs/ROADMAP.md).

This folder doesn't affect the live site. The live site is still the static files in the top folder.

## Run it

```bash
cd web
npm install
npm run dev
```

Then open http://localhost:3000. No keys are needed: without Supabase settings, pages use the backup catalogue in `src/lib/catalogue-seed.ts`.

## Where things are

- `src/app/` – one folder per page. `page.tsx` is the page; `layout.tsx` is the frame around every page.
- `src/app/globals.css` – the design system: colours, type, glass, chrome and animations.
- `src/components/` – the header, footer and reusable pieces like `Button` and `Section`.
- `src/components/effects/` – the star field, chrome W, sound button and motion button.
- `src/lib/motion.ts` and `src/lib/ambientSound.ts` – the site-wide motion switch and the opt-in sound.
- `/design/` in the browser – the whole design system on one page.
- `src/lib/team.ts` – the seven team cards and their full introductions.
- `src/components/team/` – the team carousel: `TeamCarousel.tsx` draws the cards, `carousel.ts` moves them, `universe.ts` is the galaxy between cards and `team.css` is their look.
- `src/lib/searchData.ts` – the search data for Google (studio, founder and AI tools), copied from today's pages.
- `src/lib/site.ts` – the site name, navigation and homepage section order.
- `src/lib/catalogue.ts` – reads the published app list from Supabase. `src/lib/catalogue-seed.ts` is the backup copy used without a database.
- `src/app/api/revalidate-catalogue/` – refreshes app pages right after a publish.
- `src/lib/supabase/` – the database connection and table types.
- `supabase/migrations/` – the database. `0002_catalogue.sql` is the app catalogue (run it once on the chosen Supabase project). `0001_foundation.sql` is still a plan for later milestones.

## The app catalogue (Milestone 4)

Each app has up to three copies of its public details in Supabase: a **draft** only Nicolas sees, the **published** copy visitors see, and the **previous** published copy so a mistake can be undone.

1. Edit the app's `draft` row in the `webhub_app_versions` table (Supabase dashboard for now; the Control Center later).
2. Publish it: in the SQL editor run `select publish_webhub_app('webhub-hire');` (use the app's slug).
3. Pages refresh within 5 minutes, or at once if `/api/revalidate-catalogue/` is called.
4. To undo: `select restore_webhub_app('webhub-hire');`

The website can only read published copies, so a draft never shows up. If the database is down, visitors keep seeing the last published pages.

## Author

Created by [Nicolas Zapater-Lamadrid](https://www.webhubapps.com/nicolas-zapater-lamadrid/), founder of WebHub Apps.
