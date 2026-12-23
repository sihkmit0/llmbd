create extension if not exists "pgcrypto";

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  workload_data jsonb not null,
  savings numeric not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  company_name text,
  role text,
  spend_band text,
  report_id uuid references public.reports(id) on delete set null,
  created_at timestamptz not null default now()
);

-- The app writes with the service role key on the server only.
alter table public.reports enable row level security;
alter table public.leads enable row level security;
-- No anon policies: public report reads are performed server-side using the service role key.
