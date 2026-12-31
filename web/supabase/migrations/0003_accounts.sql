-- WebHub Apps: customer accounts and My WebHub (Milestone 5)
--
-- Run this file once, in the Supabase SQL editor of NickBot-1.0 (the same
-- project as the catalogue in 0002). Run 0002 first.
--
-- It only ADDS five tables. It doesn't change any table that already exists,
-- and it doesn't touch NickBot's own tables (profiles, conversations, messages)
-- or any sign-in setting. Running it twice is safe.
--
-- Sign-in itself is Supabase Auth, shared with NickBot. A WebHub customer is a
-- normal Supabase user. Everything WebHub keeps about them lives in these
-- tables, which all start with "webhub_":
--
--   webhub_profiles       the customer's name on the site and their preferences
--   webhub_saved_apps     apps they saved
--   webhub_release_alerts apps they want release news about
--   webhub_app_access     their access to each app (waitlist, beta, active...).
--                         Only the studio sets this; customers can only read it.
--                         It holds the app, the status and nothing else, so Hire
--                         profiles, advocacy records and API vault contents stay
--                         inside their own apps.
--   webhub_notifications  messages for the customer in My WebHub.
--                         Only the studio writes them; customers can read them
--                         and mark them as read.
--
-- Row-level security is on for every table: each signed-in customer reads and
-- changes ONLY their own rows. Visitors who aren't signed in can't read any of it.
-- The private service key (Control Center, Milestone 9) can read everything.
--
-- Beta requests and project enquiries come with the forms in Milestone 7. They
-- will be linked to an account only by the verified email address on that
-- account, never by an address typed into a form.

-- Profiles and preferences ---------------------------------------------------

create table if not exists public.webhub_profiles (
  id uuid primary key references auth.users (id) on delete cascade, -- same id as the Supabase user
  display_name text check (char_length(display_name) <= 80),         -- what My WebHub calls them
  calm_motion boolean not null default false,  -- stop animations on every device they sign in on
  -- Kept apart from everything else on purpose: having an account, saving an
  -- app or asking for release alerts is NOT agreeing to product news.
  product_news boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Saved apps and release alerts ----------------------------------------------
-- Both point at the app's slug (its address name, like "boreallis"), so the
-- website can use them straight away. If an app is removed, these rows go too.

create table if not exists public.webhub_saved_apps (
  user_id uuid not null references auth.users (id) on delete cascade,
  app_slug text not null references public.webhub_apps (slug) on update cascade on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, app_slug)
);

create table if not exists public.webhub_release_alerts (
  user_id uuid not null references auth.users (id) on delete cascade,
  app_slug text not null references public.webhub_apps (slug) on update cascade on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, app_slug)
);

-- Access to each app ------------------------------------------------------------

create table if not exists public.webhub_app_access (
  user_id uuid not null references auth.users (id) on delete cascade,
  app_slug text not null references public.webhub_apps (slug) on update cascade on delete cascade,
  status text not null check (status in ('waitlist', 'beta', 'active', 'paused', 'ended')),
  updated_at timestamptz not null default now(),
  primary key (user_id, app_slug)
);

-- Notifications -----------------------------------------------------------------

create table if not exists public.webhub_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  body text check (char_length(body) <= 1000),
  link text,               -- an address on webhubapps.com, like /apps/boreallis/
  read_at timestamptz,     -- empty until the customer opens it
  created_at timestamptz not null default now()
);

create index if not exists webhub_notifications_user_idx
  on public.webhub_notifications (user_id, created_at desc);

-- Row-level security ------------------------------------------------------------

alter table public.webhub_profiles enable row level security;
alter table public.webhub_saved_apps enable row level security;
alter table public.webhub_release_alerts enable row level security;
alter table public.webhub_app_access enable row level security;
alter table public.webhub_notifications enable row level security;

-- Visitors who aren't signed in get nothing from these tables.
revoke all on public.webhub_profiles, public.webhub_saved_apps, public.webhub_release_alerts,
  public.webhub_app_access, public.webhub_notifications from anon;

-- Signed-in customers get only the actions each table needs.
-- (The policies below then limit every action to their own rows.)
revoke all on public.webhub_profiles, public.webhub_saved_apps, public.webhub_release_alerts,
  public.webhub_app_access, public.webhub_notifications from authenticated;
grant select, insert, update on public.webhub_profiles to authenticated;
grant select, insert, delete on public.webhub_saved_apps to authenticated;
grant select, insert, delete on public.webhub_release_alerts to authenticated;
grant select on public.webhub_app_access to authenticated;
grant select on public.webhub_notifications to authenticated;
grant update (read_at) on public.webhub_notifications to authenticated; -- only "mark as read"

-- "(select auth.uid())" is the id of whoever is signed in.

drop policy if exists "Customers read their own profile" on public.webhub_profiles;
create policy "Customers read their own profile" on public.webhub_profiles
  for select to authenticated using ((select auth.uid()) = id);

drop policy if exists "Customers create their own profile" on public.webhub_profiles;
create policy "Customers create their own profile" on public.webhub_profiles
  for insert to authenticated with check ((select auth.uid()) = id);

drop policy if exists "Customers update their own profile" on public.webhub_profiles;
create policy "Customers update their own profile" on public.webhub_profiles
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

drop policy if exists "Customers read their saved apps" on public.webhub_saved_apps;
create policy "Customers read their saved apps" on public.webhub_saved_apps
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Customers save apps" on public.webhub_saved_apps;
create policy "Customers save apps" on public.webhub_saved_apps
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Customers unsave apps" on public.webhub_saved_apps;
create policy "Customers unsave apps" on public.webhub_saved_apps
  for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Customers read their alerts" on public.webhub_release_alerts;
create policy "Customers read their alerts" on public.webhub_release_alerts
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Customers turn alerts on" on public.webhub_release_alerts;
create policy "Customers turn alerts on" on public.webhub_release_alerts
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Customers turn alerts off" on public.webhub_release_alerts;
create policy "Customers turn alerts off" on public.webhub_release_alerts
  for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Customers read their app access" on public.webhub_app_access;
create policy "Customers read their app access" on public.webhub_app_access
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Customers read their notifications" on public.webhub_notifications;
create policy "Customers read their notifications" on public.webhub_notifications
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Customers mark their notifications read" on public.webhub_notifications;
create policy "Customers mark their notifications read" on public.webhub_notifications
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Keep updated_at current on profiles ------------------------------------------

create or replace function public.webhub_touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists webhub_profiles_touch on public.webhub_profiles;
create trigger webhub_profiles_touch before update on public.webhub_profiles
  for each row execute function public.webhub_touch_updated_at();
