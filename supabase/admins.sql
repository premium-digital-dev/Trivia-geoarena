-- The admins, on their own.
--
-- schema.sql holds the whole database. This is only the part that was added
-- with account-based admin access. Paste it into Supabase -> SQL Editor and
-- run it. Running it again is safe.

-- The accounts an owner has made admins. Owners themselves are listed in the
-- ADMIN_EMAILS variable, not here. Only the server reads or writes it.
create table if not exists public.admins (
  email text primary key,
  added_by text,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

drop policy if exists "the service role manages the admins" on public.admins;
create policy "the service role manages the admins"
  on public.admins for all
  to service_role
  using (true)
  with check (true);

-- Tell the REST API about the new table straight away.
notify pgrst, 'reload schema';
