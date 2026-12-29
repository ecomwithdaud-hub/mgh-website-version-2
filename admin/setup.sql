-- Run once in Supabase: SQL Editor > New query > paste all of this > Run.
-- First add your own login under Authentication > Users > Add user.

create table if not exists public.site (
  key text primary key check (key in ('listings', 'news')),
  value jsonb not null,
  updated_at timestamptz not null default now()
);
create table if not exists public.admins (id uuid primary key references auth.users (id) on delete cascade);

-- The logins that exist now become the admins. Anyone who signs up later does not.
insert into public.admins (id)
select id from auth.users where not exists (select 1 from public.admins);

alter table public.site enable row level security;
alter table public.admins enable row level security;

grant select on public.site to anon, authenticated;
grant insert, update on public.site to authenticated;
grant select on public.admins to authenticated;

drop policy if exists "anyone reads the site" on public.site;
create policy "anyone reads the site" on public.site for select to anon, authenticated using (true);

drop policy if exists "admins see themselves" on public.admins;
create policy "admins see themselves" on public.admins for select to authenticated using (id = auth.uid());

drop policy if exists "admins add" on public.site;
create policy "admins add" on public.site for insert to authenticated
  with check (exists (select 1 from public.admins where id = auth.uid()));

drop policy if exists "admins change" on public.site;
create policy "admins change" on public.site for update to authenticated
  using (exists (select 1 from public.admins where id = auth.uid()))
  with check (exists (select 1 from public.admins where id = auth.uid()));
