-- ════════════════════════════════════════════════════════════════════
-- Alpha Roofing Canada — Bookings table (CORRECTED)
--
-- The key fix: after enabling RLS you must ALSO grant the INSERT
-- privilege to the `anon` role. An RLS policy alone does NOT grant
-- table privileges, so without this GRANT the publishable key (which
-- acts as `anon` for anonymous form submissions) gets:
--   "permission denied for table bookings"
-- ════════════════════════════════════════════════════════════════════

-- 1. Create the table
create table if not exists public.bookings (
  id           uuid primary key default gen_random_uuid(),
  full_name    text not null,
  email        text not null,
  phone        text not null,
  service      text not null,
  date         text not null,
  time         text not null,
  address      text not null,
  city         text not null,
  details      text,
  created_at   timestamptz not null default now()
);

comment on table  public.bookings             is 'Appointment bookings submitted via the Alpha Roofing Canada website';
comment on column public.bookings.full_name  is 'Customer full name';
comment on column public.bookings.service    is 'Selected service id (e.g. metal-roofing, shingle-roof)';

-- 2. Enable Row Level Security
alter table public.bookings enable row level security;

-- 3. CRITICAL: grant the INSERT privilege to anon + authenticated roles.
--    RLS policies alone do not grant privileges — without this the
--    publishable key (acting as `anon`) is denied.
grant insert on public.bookings to anon, authenticated;

-- 4. RLS policy: allow anonymous + authenticated users to insert bookings
drop policy if exists "Allow insert bookings" on public.bookings;
create policy "Allow insert bookings"
  on public.bookings
  for insert
  to anon, authenticated
  with check (true);

-- 5. Reads stay restricted to authenticated users only (privacy).
--    (The owner / service role bypasses RLS and can view all bookings
--     via the Supabase dashboard or the API with the secret key.)
drop policy if exists "Allow authenticated select" on public.bookings;
create policy "Allow authenticated select"
  on public.bookings
  for select
  to authenticated
  using (true);
