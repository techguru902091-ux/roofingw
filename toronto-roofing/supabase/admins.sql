-- ════════════════════════════════════════════════════════════════════
-- Alpha Roofing Canada — Admins table
-- Run in Supabase (uyqtyrtxogdipspevcne) → SQL Editor
--
-- Stores the single admin account used to log into the /admin panel.
-- Access is enforced server-side via API routes; this table holds the
-- email + scrypt password hash. RLS is disabled because all reads/writes
-- happen server-side with the publishable key, never from the browser.
-- ════════════════════════════════════════════════════════════════════

create table if not exists public.admins (
  id            uuid primary key default gen_random_uuid(),
  email         text not null unique,
  password_hash text not null,
  created_at    timestamptz not null default now()
);

comment on table  public.admins               is 'Single admin account for the /admin dashboard (signup is one-slot only)';
comment on column public.admins.password_hash is 'scrypt hash in format salt:hash';

-- RLS off — access is gated server-side via the admin session cookie.
alter table public.admins disable row level security;
