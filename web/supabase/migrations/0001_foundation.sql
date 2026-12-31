-- WebHub Apps: database foundation (Milestone 1 DRAFT)
-- This file has NOT been run on any Supabase project. It is a starting plan
-- for later milestones. Review it before applying it anywhere.
--
-- The app tables (products and their draft/published versions) moved to
-- 0002_catalogue.sql in Milestone 4, as webhub_apps and webhub_app_versions.
-- Customer accounts moved to 0003_accounts.sql in Milestone 5, as webhub_profiles
-- and webhub_saved_apps (NickBot-1.0 already has its own "profiles" table).
-- What's left here is only a plan for the forms in Milestone 7.
--
-- Tables:
--   beta_requests      "Request beta access" form submissions
--   project_enquiries  "Start a project" form submissions
--
-- Row-level security (RLS) is on for every table. Visitors can send forms. Nobody reads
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
