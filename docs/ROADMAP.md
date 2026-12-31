# WebHub Apps development roadmap

The new webhubapps.com, built one milestone at a time in numerical order.
Each milestone is checked and merged by Nicolas before the next one starts.
The new app lives in `web/`; today's live site stays in the top folder until it is replaced.

| # | Milestone | Status |
|---|-----------|--------|
| 1 | Architecture and bare skeleton | In review |
| 2 | Luxury visual identity | Not started |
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

## Waiting on a decision

- **Domains.** `www.webhubapps.com` and `webhubapps.com` are attached to the WebHub Hire project in Vercel, and `www` points at an older WebHub Apps release (Dec 25). Moving them to the WebHub Apps project waits for Nicolas.
- **How the new app ships.** When the homepage has moved across (Milestone 3), the WebHub Apps Vercel project can switch its root folder to `web/`. Until then the live site is unchanged.
