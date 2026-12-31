# WebHub Apps development roadmap

The new webhubapps.com, built one milestone at a time in numerical order.
Each milestone is checked and merged by Nicolas before the next one starts.
The new app lives in `web/`; today's live site stays in the top folder until it is replaced.

| # | Milestone | Status |
|---|-----------|--------|
| 1 | Architecture and bare skeleton | Done |
| 2 | Luxury visual identity | Done |
| 3 | Homepage and team | Done |
| 4 | Dynamic application catalogue | Done |
| 5 | Authentication and customer dashboard | In review |
| 6 | Digital Lounge | Not started |
| 7 | Boreallis and customer services | Not started |
| 8 | WebHub Apps Store | Not started |
| 9 | Founder's Control Center | Not started |
| 10 | Comprehensive testing and production launch | Not started |

## Milestone 1: what's in place

- Next.js (App Router), TypeScript and Tailwind CSS in `web/`.
- Shared layout with header, footer, skip link and focus styles.
- Homepage sections in the agreed order, with ids that keep `/#apps`, `/#team` and `/#about` working.
- Empty page layouts: `/apps/`, `/apps/[slug]/`, `/boreallis/`, `/nicolas-zapater-lamadrid/`, `/team` (forwards to `/#team`), `/lounge/` and its three spaces, `/start-a-project/`, `/account/`, `/store/`.
- Database foundation: a Supabase client that runs without keys, hand-written table types and a draft migration (`web/supabase/migrations/0001_foundation.sql`, not applied anywhere).

## Milestone 2: what's in place

- One design system in `web/src/app/globals.css`, with the colours, type, glass and glow taken from today's `style.css`: midnight background, cyan for actions, violet for depth, magenta for small highlights, Plus Jakarta Sans.
- Reusable looks: `eyebrow` labels, `display` and `heading` type, `glass`, solid `surface` panels behind text, `chrome-edge` borders, the moving `sheen` reflection and `field` inputs.
- Signature effects in `web/src/components/effects/`: the still star field from `studio.js`, the chrome W with float, reflection and mouse tilt, the opt-in ambient sound, and a motion switch.
- A still version of everything: the site stops all animation when a device asks for reduced motion, or when a visitor presses the motion button in the header. Sound always starts off.
- Shown on the homepage (headline left, chrome W right, Explore apps plus a quieter Start a project, a full-width Boreallis sample chat), a product page (`/apps/boreallis/`), the enquiry form (`/start-a-project/`, preview only, sends nothing) and the Observatory (`/lounge/observatory/`).
- The chat button in the corner hides while someone types in a form, and while anything marked `data-keep-clear` sits under it.
- `/design/` shows the whole system on one page.

## Milestone 3: what's in place

- Today's homepage, moved into the new design word for word: the headline, the "Built with AI" and "Technology" strips, the app cards (with the same descriptions), and the founder's note "A new beginning." with its links to About Nicolas and the team.
- The seven-card Meet the Team carousel with every full introduction unchanged. Its words live in `web/src/lib/team.ts`, its looks in `web/src/components/team/team.css`, and its movement in `web/src/components/team/carousel.ts` (a line-by-line port of `team/team.js`).
- The carousel still swipes, follows the arrow keys and profile buttons, plays by itself, pauses when a card is opened or scrolls out of view, and closes a card with Escape. In still mode it never plays by itself.
- The galaxy between cards (`web/src/components/team/universe.ts`, from `team/universe.js`) only loads when the carousel comes into view, and never in still mode.
- Every name, role and introduction is in the page itself, so it can be read even if scripts don't load.
- The chat button steps aside from the carousel controls.
- Nicolas's biography at `/nicolas-zapater-lamadrid/` and Boreallis's page at `/boreallis/`, with the same words, links, beta offer and search data as today. "Try her now" opens the chat panel, which stays a preview until Milestone 7.
- Old addresses still work: `/#apps`, `/#team`, `/#about`, `/team`, profile links like `/#claude` or `/team#claude`, `/boreallis/` and `/nicolas-zapater-lamadrid/`.
- The homepage keeps today's title, description, sharing picture and search data (founder credit included). The new app still asks search engines not to list it until launch (Milestone 10).

## Milestone 4: what's in place

- The catalogue lives in Supabase: `web/supabase/migrations/0002_catalogue.sql` adds `webhub_apps` and `webhub_app_versions`. It only adds tables, so it is safe in a project other apps already use.
- Each app has a draft, a published and a previous copy. `publish_webhub_app(slug)` publishes a draft; `restore_webhub_app(slug)` puts the previous copy back. Only the private service key can run them.
- Row-level security: the website can read published copies only. A draft app has no card and no page.
- The homepage cards, `/apps/` and every app page read the same published details, so they always agree. Each page shows its status in the studio's words, who it's for, the offer, privacy, support and one action: Open app, Request beta access or Get updates.
- `/apps/` adds Launch news from each app's announcement.
- Pages are built once and refresh at most every 5 minutes, or right away through `/api/revalidate-catalogue/`. If the database is down, visitors keep seeing the last good pages. Without a database, the backup copy in `web/src/lib/catalogue-seed.ts` is used.
- Still to fill in: privacy summaries for every app, and real screenshots for Hire, Master API and The Star Project. Boreallis's answers will read the same catalogue in Milestone 7.

## Milestone 5: what's in place

- Sign-in at `/sign-in/` with a one-time link sent by email, through Supabase Auth in the NickBot-1.0 project. No passwords. A new email address gets an account the first time its link is used.
- My WebHub at `/account/`: messages from the studio, the apps a customer has access to (status and a link to continue, nothing more), saved apps, release alerts for each app, a place for their requests, and preferences (their name, keeping the site still on every device, and product news as its own separate choice).
- Save and Get release alerts buttons on every app page. Visitors who aren't signed in see one quiet "Sign in" link instead; browsing and enquiries never need an account.
- A Sign in / My WebHub button in the header.
- `web/supabase/migrations/0003_accounts.sql` adds five tables, all starting with `webhub_`: profiles, saved apps, release alerts, app access and notifications. It changes nothing that already exists, including NickBot's own tables and sign-in settings.
- Row-level security: each customer reads and changes only their own rows. Customers can't give themselves app access or write messages; only the studio can (Control Center, Milestone 9). Visitors who aren't signed in can't read any of it.
- `web/supabase/tests/accounts_two_customers.sql` checks with two pretend customers that neither can see or change the other's data. It undoes itself when it finishes.
- On previews only, "Use a sample account" opens My WebHub with pretend data kept in that browser, so the screens can be checked without signing in.
- Beta requests and project enquiries connect to an account in Milestone 7, only through the account's verified email address.

## Waiting on a decision

- **Switching on sign-in in NickBot-1.0.** Two steps need Nicolas's yes: running `0003_accounts.sql` there, and adding the WebHub addresses to the sign-in links Supabase allows (Authentication, URL Configuration). Until then, signing in works but My WebHub says it isn't switched on yet.

- **How the new app ships.** With the homepage moved across (Milestone 3), the WebHub Apps Vercel project could switch its root folder to `web/`. Nicolas decides when. Until then the live site is unchanged. Before switching, Boreallis's live chat (`boreallis.js` and `api/agent.mjs`) needs its new home, which is planned for Milestone 7.
