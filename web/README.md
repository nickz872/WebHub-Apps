# WebHub Apps (new site)

The next version of [webhubapps.com](https://www.webhubapps.com), built with Next.js, TypeScript and Tailwind CSS. Data will come from Supabase; hosting is on Vercel. The roadmap is in [`../docs/ROADMAP.md`](../docs/ROADMAP.md).

This folder doesn't affect the live site. The live site is still the static files in the top folder.

## Run it

```bash
cd web
npm install
npm run dev
```

Then open http://localhost:3000. No keys are needed: without Supabase settings, pages use the placeholder catalogue in `src/lib/catalogue.ts`.

## Where things are

- `src/app/` – one folder per page. `page.tsx` is the page; `layout.tsx` is the frame around every page.
- `src/components/` – the header, footer and reusable pieces like `Button` and `Section`.
- `src/lib/site.ts` – the site name, navigation and homepage section order.
- `src/lib/catalogue.ts` – the app list (moves to Supabase in Milestone 4).
- `src/lib/supabase/` – the database connection and table types.
- `supabase/migrations/` – the draft database plan. Not applied to any project yet.

## Author

Created by [Nicolas Zapater-Lamadrid](https://www.webhubapps.com/nicolas-zapater-lamadrid/), founder of WebHub Apps.
