-- Test: two customers can't see or change each other's My WebHub data.
--
-- Run it in the Supabase SQL editor after 0003_accounts.sql (or on a local copy).
-- Everything happens inside one transaction that is ROLLED BACK at the end,
-- so it leaves nothing behind: no test users, no rows.
-- If every check passes, the last line says "All account checks passed".
-- If one fails, it stops with an error that says which check.

begin;

-- Two pretend customers, Ana and Ben.
insert into auth.users (id, email) values
  ('00000000-0000-4000-a000-00000000000a', 'ana@example.test'),
  ('00000000-0000-4000-a000-00000000000b', 'ben@example.test');

-- The studio (service role) gives each of them app access and a notification.
insert into public.webhub_app_access (user_id, app_slug, status) values
  ('00000000-0000-4000-a000-00000000000a', 'boreallis', 'beta'),
  ('00000000-0000-4000-a000-00000000000b', 'webhub-hire', 'active');
insert into public.webhub_notifications (user_id, title) values
  ('00000000-0000-4000-a000-00000000000a', 'For Ana'),
  ('00000000-0000-4000-a000-00000000000b', 'For Ben');

-- Act as Ana -------------------------------------------------------------------
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-00000000000a","role":"authenticated"}', true);
select set_config('request.jwt.claim.sub', '00000000-0000-4000-a000-00000000000a', true);

insert into public.webhub_profiles (id, display_name) values ('00000000-0000-4000-a000-00000000000a', 'Ana');
insert into public.webhub_saved_apps (user_id, app_slug) values ('00000000-0000-4000-a000-00000000000a', 'boreallis');
insert into public.webhub_release_alerts (user_id, app_slug) values ('00000000-0000-4000-a000-00000000000a', 'boreallis');

do $$
begin
  -- Ana can't create rows for Ben.
  begin
    insert into public.webhub_saved_apps (user_id, app_slug) values ('00000000-0000-4000-a000-00000000000b', 'boreallis');
    raise exception 'FAILED: Ana saved an app into Ben''s list';
  exception when insufficient_privilege then null; end;

  begin
    insert into public.webhub_profiles (id, display_name) values ('00000000-0000-4000-a000-00000000000b', 'Not Ben');
    raise exception 'FAILED: Ana created Ben''s profile';
  exception when insufficient_privilege then null; end;

  -- Ana can't give herself app access or write notifications.
  begin
    insert into public.webhub_app_access (user_id, app_slug, status) values ('00000000-0000-4000-a000-00000000000a', 'webhub-hire', 'active');
    raise exception 'FAILED: Ana gave herself app access';
  exception when insufficient_privilege then null; end;

  begin
    insert into public.webhub_notifications (user_id, title) values ('00000000-0000-4000-a000-00000000000a', 'Fake');
    raise exception 'FAILED: Ana wrote a notification';
  exception when insufficient_privilege then null; end;

  -- Ana can mark her notification read, but not change its words.
  update public.webhub_notifications set read_at = now();
  begin
    update public.webhub_notifications set title = 'Changed';
    raise exception 'FAILED: Ana changed a notification''s title';
  exception when insufficient_privilege then null; end;

  -- Ana sees only her own rows.
  if (select count(*) from public.webhub_app_access) <> 1
     or exists (select 1 from public.webhub_app_access where app_slug <> 'boreallis') then
    raise exception 'FAILED: Ana sees app access that is not hers';
  end if;
  if (select count(*) from public.webhub_notifications) <> 1 then
    raise exception 'FAILED: Ana sees notifications that are not hers';
  end if;
end $$;

-- Act as Ben -------------------------------------------------------------------
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-00000000000b","role":"authenticated"}', true);
select set_config('request.jwt.claim.sub', '00000000-0000-4000-a000-00000000000b', true);

do $$
declare n int;
begin
  if (select count(*) from public.webhub_profiles) <> 0 then raise exception 'FAILED: Ben sees Ana''s profile'; end if;
  if (select count(*) from public.webhub_saved_apps) <> 0 then raise exception 'FAILED: Ben sees Ana''s saved apps'; end if;
  if (select count(*) from public.webhub_release_alerts) <> 0 then raise exception 'FAILED: Ben sees Ana''s alerts'; end if;
  if (select count(*) from public.webhub_notifications where title = 'For Ana') <> 0 then raise exception 'FAILED: Ben sees Ana''s notification'; end if;

  -- Ben's changes can't reach Ana's rows (they match nothing).
  update public.webhub_profiles set display_name = 'Hacked' where id = '00000000-0000-4000-a000-00000000000a';
  get diagnostics n = row_count;
  if n <> 0 then raise exception 'FAILED: Ben changed Ana''s profile'; end if;
  delete from public.webhub_saved_apps where user_id = '00000000-0000-4000-a000-00000000000a';
  get diagnostics n = row_count;
  if n <> 0 then raise exception 'FAILED: Ben removed Ana''s saved app'; end if;
end $$;

-- Act as a visitor who isn't signed in ------------------------------------------
reset role;
set local role anon;
do $$
begin
  perform 1 from public.webhub_profiles;
  raise exception 'FAILED: a visitor could read profiles';
exception when insufficient_privilege then null;
end $$;

reset role;
-- Ana's own rows are still there and unchanged.
do $$
begin
  if (select display_name from public.webhub_profiles where id = '00000000-0000-4000-a000-00000000000a') <> 'Ana' then
    raise exception 'FAILED: Ana''s profile changed';
  end if;
  if (select count(*) from public.webhub_saved_apps) <> 1 then raise exception 'FAILED: Ana''s saved app is gone'; end if;
end $$;

select 'All account checks passed' as result;
rollback;
