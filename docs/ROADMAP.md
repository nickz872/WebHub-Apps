# WebHub Apps development roadmap

The new webhubapps.com, built one milestone at a time in numerical order.
Each milestone is checked and merged by Nicolas before the next one starts.
The new app lives in `web/`; today's live site stays in the top folder until it is replaced.

| # | Milestone | Status |
|---|-----------|--------|
| 1 | Architecture and bare skeleton | Done |
| 2 | Luxury visual identity | In review |
| 3 | Homepage and team | Not started |
| 4 | Dynamic application catalogue | Not started |
| 5 | Authentication and customer dashboard | Not started |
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

## Waiting on a decision

- **How the new app ships.** When the homepage has moved across (Milestone 3), the WebHub Apps Vercel project can switch its root folder to `web/`. Until then the live site is unchanged.
