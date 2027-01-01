-- Test: forms are saved only through the server, duplicates get the same
-- reference, and each customer sees only their own requests.
--
-- Run it in the Supabase SQL editor after 0004_requests.sql (or on a local copy).
-- Everything happens inside one transaction that is ROLLED BACK at the end,
-- so it leaves nothing behind. If every check passes, the last line says
-- "All request checks passed". If one fails, it stops and says which check.

begin;

-- Two pretend customers with confirmed emails, and one who never confirmed.
insert into auth.users (id, email, email_confirmed_at) values
  ('00000000-0000-4000-a000-0000000000a1', 'ana@example.test', now()),
  ('00000000-0000-4000-a000-0000000000b1', 'ben@example.test', now()),
  ('00000000-0000-4000-a000-0000000000c1', 'cleo@example.test', null);

create temporary table refs (who text, reference text, duplicate boolean) on commit drop;
grant all on refs to public;

-- The website's server (service role) sends the forms.
set local role service_role;
insert into refs select 'ana-beta', * from public.submit_webhub_request('beta', 'Ana', 'Ana@Example.test', 'We run a bakery.', 'boreallis', 'Ana''s Bakery', 'https://example.test');
insert into refs select 'ana-beta-again', * from public.submit_webhub_request('beta', 'Ana', 'ana@example.test', 'Asking again.', 'boreallis');
insert into refs select 'ben-support', * from public.submit_webhub_request('support', 'Ben', 'ben@example.test', 'The page will not load.', 'webhub-hire', null, null, 'Something isn''t working');
insert into refs select 'ben-support-again', * from public.submit_webhub_request('support', 'Ben', 'ben@example.test', 'The page will not load.', 'webhub-hire', null, null, 'Something isn''t working');
insert into refs select 'ben-support-other-app', * from public.submit_webhub_request('support', 'Ben', 'ben@example.test', 'The page will not load.', 'webhub-master-api', null, null, 'Something isn''t working');
insert into refs select 'cleo-project', * from public.submit_webhub_request('project', 'Cleo', 'cleo@example.test', 'A booking app.', null, null, null, null, 'My customers');

do $$
begin
  if (select reference from refs where who = 'ana-beta') !~ '^WH-[0-9A-F]{6}$' then raise exception 'FAILED: reference looks wrong'; end if;
  if (select reference from refs where who = 'ana-beta') <> (select reference from refs where who = 'ana-beta-again')
     or not (select duplicate from refs where who = 'ana-beta-again') then
    raise exception 'FAILED: a second beta request got a new reference';
  end if;
  if (select reference from refs where who = 'ben-support') <> (select reference from refs where who = 'ben-support-again') then
    raise exception 'FAILED: the same support message twice got two references';
  end if;
  if (select reference from refs where who = 'ben-support') = (select reference from refs where who = 'ben-support-other-app') then
    raise exception 'FAILED: the same message about another app was treated as a duplicate';
  end if;
  if (select state from public.webhub_requests where reference = (select reference from refs where who = 'ana-beta')) <> 'pending' then
    raise exception 'FAILED: a beta request didn''t start as pending';
  end if;
  if (select count(*) from public.webhub_requests) <> 4 then raise exception 'FAILED: expected 4 saved requests'; end if;
  if (select news_opt_in from public.webhub_requests where kind = 'project') then raise exception 'FAILED: news was on without a yes'; end if;
end $$;

-- Visitors and signed-in customers can't send forms straight to the database ----
set local role anon;
do $$
begin
  perform public.submit_webhub_request('support', 'Spam', 'spam@example.test', 'Spam');
  raise exception 'FAILED: a visitor called the form function directly';
exception when insufficient_privilege then null;
end $$;
do $$
begin
  perform 1 from public.webhub_requests;
  raise exception 'FAILED: a visitor could read requests';
exception when insufficient_privilege then null;
end $$;

-- Act as Ana -------------------------------------------------------------------
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-0000000000a1","role":"authenticated"}', true);
select set_config('request.jwt.claim.sub', '00000000-0000-4000-a000-0000000000a1', true);
do $$
begin
  if (select count(*) from public.webhub_requests) <> 1 then raise exception 'FAILED: Ana should see exactly her one request'; end if;
  if (select kind from public.webhub_requests) <> 'beta' then raise exception 'FAILED: Ana saw someone else''s request'; end if;
  begin
    perform message from public.webhub_requests;
    raise exception 'FAILED: customers could read message text';
  exception when insufficient_privilege then null; end;
  begin
    perform email from public.webhub_requests;
    raise exception 'FAILED: customers could read email addresses';
  exception when insufficient_privilege then null; end;
  begin
    insert into public.webhub_requests (reference, kind, name, email, message, state) values ('WH-FAKE01', 'support', 'x', 'x@x.x', 'x', 'new');
    raise exception 'FAILED: a customer wrote a request directly';
  exception when insufficient_privilege then null; end;
  begin
    perform public.submit_webhub_request('support', 'Ana', 'ana@example.test', 'Direct');
    raise exception 'FAILED: a customer called the form function directly';
  exception when insufficient_privilege then null; end;
end $$;

-- Act as Ben -------------------------------------------------------------------
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-0000000000b1","role":"authenticated"}', true);
select set_config('request.jwt.claim.sub', '00000000-0000-4000-a000-0000000000b1', true);
do $$
begin
  if (select count(*) from public.webhub_requests) <> 2 or exists (select 1 from public.webhub_requests where kind <> 'support') then
    raise exception 'FAILED: Ben should see only his two support requests';
  end if;
end $$;

-- Act as Cleo, whose email isn't confirmed ----------------------------------------
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-0000000000c1","role":"authenticated"}', true);
select set_config('request.jwt.claim.sub', '00000000-0000-4000-a000-0000000000c1', true);
do $$
begin
  if (select count(*) from public.webhub_requests) <> 0 then raise exception 'FAILED: an unconfirmed email saw requests'; end if;
end $$;

reset role;
select 'All request checks passed' as result;
rollback;
