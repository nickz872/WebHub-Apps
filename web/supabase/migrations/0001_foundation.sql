-- WebHub Apps: database foundation (Milestone 1 DRAFT)
-- This file has NOT been run on any Supabase project. It is a starting plan
-- for later milestones. Review it before applying it anywhere.
--
-- The app tables (products and their draft/published versions) moved to
-- 0002_catalogue.sql in Milestone 4, as webhub_apps and webhub_app_versions.
-- Run 0002 on its own; this file is still only a plan for Milestones 5 to 7.
-- Before running this one: the NickBot-1.0 project already has its own
-- "profiles" table, so the customer tables here need new names if they go there.
--
-- Tables:
--   beta_requests      "Request beta access" form submissions
--   project_enquiries  "Start a project" form submissions
--   profiles           customer accounts (My WebHub), linked to Supabase Auth
--   saved_products     apps a customer saved
--
-- Row-level security (RLS) is on for every table. Visitors can read published
-- app details and send forms. Customers see only their own rows. Nobody reads
-- form submissions from the browser; the founder's Control Center will read
-- them on the server with a private key (Milestone 9).

create extension if not exists pgcrypto;

-- Forms --------------------------------------------------------------------

-- Short reference shown to the visitor after they send a form, like WH-7K3Q9X.
create or replace function public.new_reference() returns text
language sql volatile as $$
  select 'WH-' || upper(substr(encode(gen_random_bytes(6), 'hex'), 1, 6));
$$;

create table public.beta_requests (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique default public.new_reference(),
  product_slug text not null,
  name text not null check (char_length(name) between 1 and 200),
  email text not null check (char_length(email) between 3 and 320),
  website text,
  message text check (char_length(message) <= 4000),
  state text not null default 'pending' check (state in ('pending', 'approved', 'declined')),
  created_at timestamptz not null default now()
);

create table public.project_enquiries (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique default public.new_reference(),
  problem text not null check (char_length(problem) between 1 and 4000),
  audience text not null check (char_length(audience) between 1 and 2000),
  name text not null check (char_length(name) between 1 and 200),
  email text not null check (char_length(email) between 3 and 320),
  -- Kept separate on purpose: sending an enquiry is not agreeing to marketing.
  marketing_consent boolean not null default false,
  state text not null default 'new' check (state in ('new', 'replied', 'closed')),
  created_at timestamptz not null default now()
);

alter table public.beta_requests enable row level security;
alter table public.project_enquiries enable row level security;

-- Visitors may send a form, but may not read anyone's submissions.
create policy "Anyone can send a beta request" on public.beta_requests
  for insert with check (state = 'pending');

create policy "Anyone can send a project enquiry" on public.project_enquiries
  for insert with check (state = 'new');

-- Customer accounts ---------------------------------------------------------

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);

create table public.saved_products (
  user_id uuid not null references auth.users (id) on delete cascade,
  app_id uuid not null references public.webhub_apps (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, app_id)
);

alter table public.profiles enable row level security;
alter table public.saved_products enable row level security;

create policy "Customers read their own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Customers update their own profile" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "Customers create their own profile" on public.profiles
  for insert with check (auth.uid() = id);

create policy "Customers read their saved apps" on public.saved_products
  for select using (auth.uid() = user_id);
create policy "Customers save apps" on public.saved_products
  for insert with check (auth.uid() = user_id);
create policy "Customers remove saved apps" on public.saved_products
  for delete using (auth.uid() = user_id);
