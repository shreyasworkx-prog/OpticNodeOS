-- Production schema starter. Review and apply only after creating your Supabase project.
create type public.lead_status as enum (
  'New Request', 'Discovery Call', 'Building Agent', 'Testing', 'Live Client'
);

create table public.deployment_requests (
  id uuid primary key default gen_random_uuid(),
  request_code text unique not null,
  package text not null check (package in ('Starter','Growth','Business','Enterprise','Custom')),
  full_name text not null,
  company text not null,
  email text not null,
  phone text not null,
  website text,
  industry text not null,
  use_cases text[] not null default '{}',
  languages text[] not null default '{}',
  monthly_call_volume text,
  project_brief text not null,
  status public.lead_status not null default 'New Request',
  internal_notes text,
  assigned_to uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Do not enable anonymous SELECT/UPDATE/DELETE. Public form submission should use
-- a server-side Edge Function or API route with validation, rate limiting and spam protection.
-- Authenticated team members should be granted access through a reviewed RLS policy.
alter table public.deployment_requests enable row level security;

-- Example authenticated staff policy. Restrict staff membership further in production
-- with an allowlisted team table/role claim before using this policy.
create policy "authenticated staff can read requests"
on public.deployment_requests for select to authenticated using (true);
create policy "authenticated staff can update requests"
on public.deployment_requests for update to authenticated using (true) with check (true);
