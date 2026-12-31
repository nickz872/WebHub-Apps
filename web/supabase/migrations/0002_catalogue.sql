-- WebHub Apps: the app catalogue (Milestone 4)
--
-- Run this file once, in the Supabase SQL editor, on the project Nicolas picks.
-- It only ADDS two tables and two functions. It doesn't touch any table that
-- already exists, so it is safe in a project that other apps also use
-- (that's why the tables start with "webhub_").
--
-- How it works, in plain words:
--   webhub_apps          one row per app: its address name (slug) and its place in the list.
--   webhub_app_versions  the public details of each app, kept in up to three copies:
--                          draft      what Nicolas is still editing. Nobody else can see it.
--                          published  what visitors see on the website.
--                          previous   the published copy from before the last publish,
--                                     so it can be put back with one call.
--
-- Visitors (the "anon" key used by the website) can read ONLY published copies.
-- Nobody can write from the browser. Editing and publishing happen with the
-- private service key, from the founder's Control Center (Milestone 9) or the
-- Supabase dashboard.

create extension if not exists pgcrypto;

-- Apps ----------------------------------------------------------------------

create table if not exists public.webhub_apps (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'), -- used in the address, like /apps/boreallis/
  sort_order int not null default 100,                    -- smaller numbers show first
  created_at timestamptz not null default now()
);

create table if not exists public.webhub_app_versions (
  id uuid primary key default gen_random_uuid(),
  app_id uuid not null references public.webhub_apps (id) on delete cascade,
  state text not null check (state in ('draft', 'published', 'previous')),

  name text not null check (char_length(name) between 1 and 80),
  summary text not null check (char_length(summary) between 1 and 300),  -- one sentence for cards
  description text,                                                     -- a short paragraph for the app's page
  audience text,                                                        -- who it's for
  status text not null check (status in ('available', 'beta', 'in_development')),
  status_label text,                 -- the studio's own words for where it stands, like "Launching soon"
  destination text not null,         -- where the app lives; each app keeps its own domain
  preview_url text,                  -- a real screenshot, if there is one
  preview_alt text,                  -- what the screenshot shows, for screen readers
  privacy_note text,                 -- what the app keeps and for how long; empty means "not written yet"
  support_url text,                  -- empty means the studio's contact email
  offer_terms text,                  -- for example the beta offer
  announcement text,                 -- launch news, shown on the catalogue page
  announced_on date,
  accent text not null default 'cyan' check (accent in ('cyan', 'violet', 'magenta')),

  updated_at timestamptz not null default now(),
  published_at timestamptz
);

-- At most one draft, one published and one previous copy per app.
-- "deferrable" lets restore swap two copies in one step without tripping this rule.
alter table public.webhub_app_versions drop constraint if exists webhub_app_versions_one_per_state;
alter table public.webhub_app_versions add constraint webhub_app_versions_one_per_state
  unique (app_id, state) deferrable initially deferred;

alter table public.webhub_apps enable row level security;
alter table public.webhub_app_versions enable row level security;

-- Visitors may see an app only once it has a published copy.
drop policy if exists "Visitors read published apps" on public.webhub_apps;
create policy "Visitors read published apps" on public.webhub_apps
  for select using (
    exists (
      select 1 from public.webhub_app_versions v
      where v.app_id = webhub_apps.id and v.state = 'published'
    )
  );

drop policy if exists "Visitors read published app details" on public.webhub_app_versions;
create policy "Visitors read published app details" on public.webhub_app_versions
  for select using (state = 'published');

-- No insert, update or delete policies: the browser can't change anything.

-- Publish and restore ----------------------------------------------------------

-- Publish an app's draft: the current published copy becomes "previous",
-- and a copy of the draft becomes "published". The draft stays for further edits.
create or replace function public.publish_webhub_app(app_slug text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  target uuid;
begin
  select id into target from webhub_apps where slug = app_slug;
  if target is null then
    raise exception 'No app called %', app_slug;
  end if;
  if not exists (select 1 from webhub_app_versions where app_id = target and state = 'draft') then
    raise exception 'App % has no draft to publish', app_slug;
  end if;

  delete from webhub_app_versions where app_id = target and state = 'previous';
  update webhub_app_versions set state = 'previous' where app_id = target and state = 'published';

  insert into webhub_app_versions (
    app_id, state, name, summary, description, audience, status, status_label, destination,
    preview_url, preview_alt, privacy_note, support_url, offer_terms, announcement, announced_on,
    accent, updated_at, published_at
  )
  select
    app_id, 'published', name, summary, description, audience, status, status_label, destination,
    preview_url, preview_alt, privacy_note, support_url, offer_terms, announcement, announced_on,
    accent, now(), now()
  from webhub_app_versions
  where app_id = target and state = 'draft';
end;
$$;

-- Put the previous published copy back (the current one becomes "previous").
create or replace function public.restore_webhub_app(app_slug text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  target uuid;
begin
  select id into target from webhub_apps where slug = app_slug;
  if not exists (select 1 from webhub_app_versions where app_id = target and state = 'previous') then
    raise exception 'App % has no earlier version to restore', app_slug;
  end if;

  -- Swap the two copies.
  update webhub_app_versions
    set state = case state when 'published' then 'previous' else 'published' end,
        published_at = case state when 'previous' then now() else published_at end
    where app_id = target and state in ('published', 'previous');
end;
$$;

-- Only the private service key may publish or restore.
revoke all on function public.publish_webhub_app(text) from public, anon, authenticated;
revoke all on function public.restore_webhub_app(text) from public, anon, authenticated;
grant execute on function public.publish_webhub_app(text) to service_role;
grant execute on function public.restore_webhub_app(text) to service_role;

-- First content ---------------------------------------------------------------
-- The four apps, with the same words the website uses today
-- (web/src/lib/catalogue-seed.ts holds the same copy as the website's backup).
-- Each starts with a draft and a published copy that match.

insert into public.webhub_apps (slug, sort_order) values
  ('boreallis', 10),
  ('webhub-hire', 20),
  ('webhub-master-api', 30),
  ('the-star-project', 40)
on conflict (slug) do nothing;

insert into public.webhub_app_versions (
  app_id, state, name, summary, description, audience, status, status_label, destination,
  preview_url, preview_alt, privacy_note, support_url, offer_terms, announcement, announced_on, accent, published_at
)
select a.id, s.state, c.name, c.summary, c.description, c.audience, c.status, c.status_label, c.destination,
       c.preview_url, c.preview_alt, null, null, c.offer_terms, c.announcement, null, c.accent,
       case s.state when 'published' then now() end
from (values
  ('boreallis', 'Boreallis',
   'An AI receptionist that chats with visitors on a business''s website.',
   'Boreallis chats with visitors on a business''s website and answers from facts the owner provides. During the beta she only chats: no bookings, payments or passing messages along yet.',
   'Owners who have a website but little web development knowledge.',
   'beta', 'Now in beta', '/boreallis/', '/boreallis.webp',
   'Boreallis, shown as a glowing glass figure with a chat window.',
   'Free beta for the first 5 businesses. Setup and chat are free during the beta. The price after the beta and the beta''s end date aren''t decided yet.',
   'Boreallis is now in beta, free for the first 5 businesses.', 'cyan'),
  ('webhub-hire', 'WebHub Hire',
   'Show employers what you can do, or find people with the practical skills your team needs.',
   'WebHub Hire is for people with hands-on skills and the employers who value them.',
   'People with hands-on skills, and the employers who value them.',
   'in_development', 'Launching soon', 'https://hire.webhubapps.com/', null, null, null, null, 'violet'),
  ('webhub-master-api', 'WebHub Master API',
   'Organize API keys by project, keep them in an encrypted vault and build a .env file for your app.',
   'WebHub Master API organizes API keys by project and builds the .env file an app needs.',
   'People who build apps and keep API keys for several projects.',
   'in_development', 'Preview available', 'https://master-api.webhubapps.com/', null, null, null, null, 'magenta'),
  ('the-star-project', 'The Star Project',
   'Get help navigating life’s challenges with a digital advocate and celebrate acts of kindness on the Star Feed.',
   'The Star Project is a digital advocate for people navigating hard situations, and a feed that recognizes acts of kindness.',
   'People navigating hard situations, and anyone who wants to celebrate kindness.',
   'in_development', 'In development', 'https://starproject.webhubapps.com/', null, null, null, null, 'cyan')
) as c(slug, name, summary, description, audience, status, status_label, destination,
       preview_url, preview_alt, offer_terms, announcement, accent)
join public.webhub_apps a on a.slug = c.slug
cross join (values ('draft'), ('published')) as s(state)
-- Skip copies that already exist, so running this file twice is harmless.
where not exists (
  select 1 from public.webhub_app_versions v where v.app_id = a.id and v.state = s.state
);
