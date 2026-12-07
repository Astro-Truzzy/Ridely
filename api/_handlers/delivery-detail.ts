import type { VercelRequest, VercelResponse } from "@vercel/node";
import { requireRole } from "../_lib/roles.js";
import { applyCors, corsHeaders, handleCorsOptions } from "../_lib/cors.js";
import { getSupabase } from "../_lib/supabase.js";

/**
 * GET /api/admin/delivery-detail?id=<uuid> — read-only drill-down for one
 * delivery: the row, the customer and rider it points at, and every ledger
 * entry that references it.
 *
 * Read-only by construction: no status transition, no refund, no wallet
 * write. Mutating a delivery moves money, so it stays out of this console
 * until that money rule is decided.
 *
 * ledger_entries has no user/rider foreign key — delivery_id is the only
 * link from money back to a trip, which is why the trail is attached here.
 *
 * Profile reads use select("*") and map explicitly rather than naming
 * columns: column sets differ between the riders and users tables in the
 * live DB, and a wrong column name is a hard PostgREST error (42703). The
 * explicit mapping below is the whitelist — unmapped columns never leave
 * the server.
 */

type Row = Record<string, unknown>;

function pick(row: Row | null, fields: string[]): Row | null {
  if (!row) return null;
  const out: Row = {};
  for (const f of fields) out[f] = row[f] ?? null;
  return out;
}

const CUSTOMER_FIELDS = ["id", "full_name", "email", "phone", "created_at"];
const RIDER_FIELDS = [
  "id",
  "full_name",
  "email",
  "phone",
  "vehicle_type",
  "plate_number",
  "account_verification_status",
  "created_at",
];

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const headers = corsHeaders(req.headers.origin, "GET, OPTIONS");

  if (req.method === "OPTIONS") {
    return handleCorsOptions(res, headers);
  }

  applyCors(res, headers);

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!requireRole(req, res)) return;

  const id = typeof req.query.id === "string" ? req.query.id.trim() : "";
  if (!id) {
    return res.status(400).json({ error: "Query must include id" });
  }

  const supabase = getSupabase();

  try {
    const { data: delivery, error } = await supabase
      .from("deliveries")
      .select(
        "id, rider_id, user_id, pickup_address, dropoff_address, parcel_size, status, total_cost, amount_paid, payment_method, payment_status, distance, created_at, updated_at, completed_at",
      )
      .eq("id", id)
      .maybeSingle();

    if (error) {
      console.error("Delivery detail fetch error:", error);
      return res.status(500).json({ error: "Failed to load delivery" });
    }
    if (!delivery) {
      return res.status(404).json({ error: "Delivery not found" });
    }

    const [customer, rider, ledger] = await Promise.all([
      delivery.user_id
        ? supabase.from("users").select("*").eq("id", delivery.user_id).maybeSingle()
        : Promise.resolve({ data: null }),
      delivery.rider_id
        ? supabase.from("riders").select("*").eq("id", delivery.rider_id).maybeSingle()
        : Promise.resolve({ data: null }),
      supabase
        .from("ledger_entries")
        .select("id, amount_kobo, type, note, currency, payout_id, created_at")
        .eq("delivery_id", id)
        .order("created_at", { ascending: false })
        .limit(50),
    ]);

    return res.status(200).json({
      delivery,
      customer: pick(customer.data as Row | null, CUSTOMER_FIELDS),
      rider: pick(rider.data as Row | null, RIDER_FIELDS),
      // Table missing (42P01) degrades to an empty trail, never a failed page.
      ledger: ledger.data ?? [],
      ledgerAvailable: !ledger.error,
    });
  } catch (err) {
    console.error("Admin delivery-detail error:", err);
    return res.status(500).json({ error: "Failed to load delivery" });
  }
}
