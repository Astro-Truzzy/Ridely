-- Phase 4: live deliveries feed (read-only). Additive only — one view,
-- no table changes, no RLS changes, no writes. The deliveries table has
-- direct user_id/rider_id FKs, so no new join columns are needed.
-- Idempotent: safe to re-run.

create or replace view public.admin_deliveries_feed as
select
  d.id,
  d.rider_id,
  d.user_id,
  d.pickup_address,
  d.dropoff_address,
  d.parcel_size::text as parcel_size,
  d.status::text as status,
  d.total_cost,
  d.amount_paid,
  d.payment_method,
  d.payment_status,
  d.distance,
  d.created_at,
  d.updated_at,
  d.completed_at
from public.deliveries d;
