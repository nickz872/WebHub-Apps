-- WebHub Apps: beta requests, project enquiries and support tickets (Milestone 7)
--
-- Run this file once, in the Supabase SQL editor of NickBot-1.0 (the same
-- project as 0002 and 0003). Run 0002 first.
--
-- It only ADDS one table and three functions, all starting with "webhub_".
-- It changes nothing that already exists, including NickBot's own tables and
-- sign-in settings. Running it twice is safe.
--
--   webhub_requests  every form a visitor sends from the website:
--                    kind 'beta'     "Request beta access" (starts as pending)
--                    kind 'project'  "Start a project"      (starts as new)
--                    kind 'support'  "Get help"             (starts as new)
--
-- Who can do what:
--   - Nobody writes to the table from the browser. The website's server sends
--     forms through submit_webhub_request(), and only the private server key
--     (service_role) may call it. That way the server's spam checks can't be
--     skipped by calling the database directly.
--   - A signed-in customer can see the reference, kind, app, subject, state and
--     dates of requests sent with THEIR verified email address (the email their
--     account signed in with). Never the message text, so nobody can read what
--     someone else typed with their address.
--   - The founder's Control Center (Milestone 9) reads and answers everything
--     with the private server key.
--
-- Marketing is kept apart: news_opt_in is its own yes/no, unticked unless the
-- visitor ticked it, and sending a request never means agreeing to news.

create extension if not exists pgcrypto;

create table if not exists public.webhub_requests (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,                 -- shown to the visitor, like WH-7K3Q9X
  kind text not null check (kind in ('beta', 'project', 'support')),
  app_slug text references public.webhub_apps (slug) on update cascade on delete set null,
  name text not null check (char_length(name) between 1 and 200),
  email text not null check (char_length(email) between 3 and 320 and email like '%_@_%'),
  business_name text check (char_length(business_name) <= 200), -- beta requests
  website text check (char_length(website) <= 500),             -- beta requests
  subject text check (char_length(subject) <= 200),             -- support topic
  message text not null check (char_length(message) between 1 and 4000), -- the problem, or what they do
  audience text check (char_length(audience) <= 2000),          -- project enquiries: who would use the app
  news_opt_in boolean not null default false,                   -- separate from the request itself
  state text not null check (state in ('pending', 'approved', 'declined', 'new', 'in_progress', 'replied', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists webhub_requests_email_idx on public.webhub_requests (lower(email), kind, created_at desc);

alter table public.webhub_requests enable row level security;

-- The signed-in customer's email, but only if Supabase has confirmed it.
-- (Sign-in links confirm it; an unconfirmed address matches nothing.)
create or replace function public.webhub_verified_email() returns text
language sql stable security definer set search_path = '' as $$
  select lower(u.email) from auth.users u
  where u.id = auth.uid() and u.email_confirmed_at is not null;
$$;
revoke all on function public.webhub_verified_email() from public, anon;
grant execute on function public.webhub_verified_email() to authenticated;

drop policy if exists "Customers see requests sent with their verified email" on public.webhub_requests;
create policy "Customers see requests sent with their verified email" on public.webhub_requests
  for select to authenticated
  using (lower(email) = public.webhub_verified_email());

revoke all on public.webhub_requests from public, anon, authenticated;
-- Column by column: the reference and where it stands, never the message or contact details.
grant select (reference, kind, app_slug, subject, state, created_at, updated_at) on public.webhub_requests to authenticated;

-- Sending a form ------------------------------------------------------------
-- Returns the reference and whether it was already sent before (a duplicate).
--   beta:             one open request per email address and app. Asking again
--                     while it's still pending gives back the same reference.
--   project, support: the same message, app and topic from the same email
--                     within 24 hours gives back the same reference.
-- More than 10 requests of one kind from one email address in a day is refused.

create or replace function public.submit_webhub_request(
  p_kind text,
  p_name text,
  p_email text,
  p_message text,
  p_app_slug text default null,
  p_business_name text default null,
  p_website text default null,
  p_subject text default null,
  p_audience text default null,
  p_news_opt_in boolean default false
) returns table (reference text, duplicate boolean)
language plpgsql security definer set search_path = '' as $$
declare
  v_email text := lower(trim(p_email));
  v_existing text;
  v_ref text;
begin
  if p_kind not in ('beta', 'project', 'support') then
    raise exception 'unknown request kind' using errcode = '22023';
  end if;
  if p_kind = 'beta' and p_app_slug is null then
    raise exception 'beta requests need an app' using errcode = '22023';
  end if;

  -- The same request again: hand back the first reference instead of a new one.
  if p_kind = 'beta' then
    select r.reference into v_existing from public.webhub_requests r
    where r.kind = 'beta' and lower(r.email) = v_email and r.app_slug = p_app_slug and r.state = 'pending'
    order by r.created_at limit 1;
  else
    select r.reference into v_existing from public.webhub_requests r
    where r.kind = p_kind and lower(r.email) = v_email
      and r.message = trim(p_message) and r.created_at > now() - interval '24 hours'
      and r.app_slug is not distinct from p_app_slug
      and r.subject is not distinct from nullif(trim(p_subject), '')
    order by r.created_at limit 1;
  end if;
  if v_existing is not null then
    return query select v_existing, true;
    return;
  end if;

  if (select count(*) from public.webhub_requests r
      where r.kind = p_kind and lower(r.email) = v_email and r.created_at > now() - interval '1 day') >= 10 then
    raise exception 'too many requests from this email today' using errcode = 'P0429';
  end if;

  -- A short reference that isn't taken yet.
  loop
    v_ref := 'WH-' || upper(substr(encode(extensions.gen_random_bytes(4), 'hex'), 1, 6));
    exit when not exists (select 1 from public.webhub_requests r where r.reference = v_ref);
  end loop;

  insert into public.webhub_requests
    (reference, kind, app_slug, name, email, business_name, website, subject, message, audience, news_opt_in, state)
  values (
    v_ref, p_kind, p_app_slug, trim(p_name), v_email, nullif(trim(p_business_name), ''), nullif(trim(p_website), ''),
    nullif(trim(p_subject), ''), trim(p_message), nullif(trim(p_audience), ''), coalesce(p_news_opt_in, false),
    case when p_kind = 'beta' then 'pending' else 'new' end
  );

  return query select v_ref, false;
end;
$$;

revoke all on function public.submit_webhub_request(text, text, text, text, text, text, text, text, text, boolean)
  from public, anon, authenticated;
grant execute on function public.submit_webhub_request(text, text, text, text, text, text, text, text, text, boolean)
  to service_role;
