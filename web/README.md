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
- `supabase/migrations/` – the database. `0002_catalogue.sql` is the app catalogue, `0003_accounts.sql` is My WebHub, `0004_requests.sql` is the forms.
- `supabase/tests/` – checks you can paste into the Supabase SQL editor. They undo themselves.
- `src/lib/account.ts` – everything My WebHub keeps for a signed-in customer, plus the preview's sample account. `src/lib/useAccount.ts` tells a page who is signed in.
- `src/app/sign-in/` and `src/app/account/` – the sign-in page and My WebHub.
- `public/boreallis.js` – Boreallis's chat widget. `src/components/BoreallisWidget.tsx` loads it; `src/app/api/agent/` is her brain; `src/lib/boreallis/facts.ts` is what she knows.
- `src/components/forms/` – the beta request and support forms and the pieces all forms share. `src/lib/requests/rules.ts` holds the checks; `src/app/api/requests/` saves forms.

## The app catalogue (Milestone 4)

Each app has up to three copies of its public details in Supabase: a **draft** only Nicolas sees, the **published** copy visitors see, and the **previous** published copy so a mistake can be undone.

1. Edit the app's `draft` row in the `webhub_app_versions` table (Supabase dashboard for now; the Control Center later).
2. Publish it: in the SQL editor run `select publish_webhub_app('webhub-hire');` (use the app's slug).
3. Pages refresh within 5 minutes, or at once if `/api/revalidate-catalogue/` is called.
4. To undo: `select restore_webhub_app('webhub-hire');`

The website can only read published copies, so a draft never shows up. If the database is down, visitors keep seeing the last published pages.

## Sign-in and My WebHub (Milestone 5)

Customers sign in with a one-time link sent by email (Supabase Auth in NickBot-1.0, the same sign-in NickBot uses). Their WebHub data lives in five tables that start with `webhub_`, and row-level security lets each customer reach only their own rows.

To switch it on:

1. In the Supabase SQL editor of NickBot-1.0, run `supabase/migrations/0003_accounts.sql` once.
2. In Supabase, Authentication, URL Configuration, add `https://www.webhubapps.com/account/` to Redirect URLs, plus the exact preview address you want to test on (for example the branch preview's `/account/`). Avoid wide patterns like `*.vercel.app`, which other people's sites can match. Leave the Site URL as it is, because NickBot uses it.
3. Optional check: paste `supabase/tests/accounts_two_customers.sql` into the SQL editor. It should say "All account checks passed".

To give a customer access to an app or send them a message (until the Control Center arrives), add a row to `webhub_app_access` or `webhub_notifications` in the Supabase dashboard.

On previews, "Use a sample account" on `/sign-in/` shows My WebHub with pretend data that stays in that browser.

## The Digital Lounge (Milestone 6)

- `src/app/lounge/` – the entrance and the three rooms: `observatory/`, `fireside/` and `atelier/` (with `DrawingCanvas.tsx`).
- `src/components/lounge/` – the shared window (`LoungeWindow.tsx`), room controls (`RoomControls.tsx`) and the optional NickBot session (`CompanionPanel.tsx`).
- `src/lib/lounge/companion.ts` – what NickBot may do when invited, and the call to the server.
- `src/app/api/lounge/companion/route.ts` – NickBot's server route. It needs the server setting `ANTHROPIC_API_KEY` (never put the key in a file). Without it, NickBot politely says it isn't connected.
- Nothing in the Lounge is saved on the server. Drawings and stories are only kept if the visitor downloads them.

## Author

Created by [Nicolas Zapater-Lamadrid](https://www.webhubapps.com/nicolas-zapater-lamadrid/), founder of WebHub Apps.

## Boreallis and the forms (Milestone 7)

Boreallis's chat (the widget from today's site) sits in the corner of every page except the Lounge. She answers through `/api/agent`, using the studio facts in `src/lib/boreallis/facts.ts` and the published catalogue, so publishing an app change also changes what she says. She needs `ANTHROPIC_API_KEY` in Vercel; without it she says she isn't connected and nothing is spent.

The beta request, Start a project and Get help forms send to `/api/requests`, which checks them and saves them in Supabase. To switch them on:

1. In the Supabase SQL editor of NickBot-1.0, run `supabase/migrations/0004_requests.sql` once.
2. In Vercel, add the private server key from Supabase (Project Settings, API keys) to the project as `SUPABASE_SERVICE_ROLE_KEY`, for Production and Preview. Keep it secret: never put `NEXT_PUBLIC_` in front of it.
3. Optional check: paste `supabase/tests/requests_privacy.sql` into the SQL editor. It should say "All request checks passed".

To read requests until the Control Center arrives: the `webhub_requests` table in the Supabase dashboard. Change a request's `state` (for example `pending` to `approved`, or `new` to `replied`) and the customer sees it in My WebHub.
