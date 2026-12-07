-- Phase 2: roles + audit log foundation.
-- Run ONCE in the mobile app's Supabase project (SQL Editor). Idempotent.
-- Adds ONE table; touches nothing the app reads. Service-role only (no
-- policies), same model as waitlist_signups / page_visits.

create table if not exists public.admin_audit_log (
  id uuid primary key default gen_random_uuid(),
  actor_role text not null,
  action text not null,
  entity text not null,
  entity_id text,
  before_data jsonb,
  after_data jsonb,
  reason text,
  ip text,
  created_at timestamptz not null default now()
);

create index if not exists admin_audit_log_created_at_idx
  on public.admin_audit_log (created_at desc);
create index if not exists admin_audit_log_entity_idx
  on public.admin_audit_log (entity, entity_id);

alter table public.admin_audit_log enable row level security;
-- No policies: the web reaches this table only through its server API using
-- the service_role key, which bypasses RLS. Never grant anon/authenticated.
