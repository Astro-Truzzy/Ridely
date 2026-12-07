import type { VercelRequest, VercelResponse } from "@vercel/node";
import { requireRole } from "../_lib/roles.js";
import { applyCors, corsHeaders, handleCorsOptions } from "../_lib/cors.js";
import { getSupabase } from "../_lib/supabase.js";

/**
 * GET /api/admin/user-detail?id=<uuid>&role=customer|rider — read-only
 * drill-down for one app account: the profile, its wallet balance, the ten
 * most recent deliveries, and the ledger rows attached to those deliveries.
 *
 * Read-only. No balance edit, no credit, no debit — money is append-only and
 * a balance is never written by a screen. Deleting stays on /api/admin/
 * app-users (super_admin only) so there is one delete path, not two.
 *
 * ledger_entries has no user/rider foreign key. The link from money to a
 * person is transitively delivery_id -> deliveries.user_id/rider_id, so the
 * trail shown here is scoped to the ten deliveries listed and no wider.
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

const DELIVERY_FIELDS =
  "id, pickup_address, dropoff_address, status, total_cost, amount_paid, payment_method, payment_status, created_at, completed_at";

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
  const role =
    req.query.role === "customer" || req.query.role === "rider"
      ? req.query.role
      : "";
  if (!id || !role) {
    return res
      .status(400)
      .json({ error: 'Query must include id and role "customer" | "rider"' });
  }

  const supabase = getSupabase();
  const table = role === "rider" ? "riders" : "users";
  const deliveryColumn = role === "rider" ? "rider_id" : "user_id";

  try {
    const [profile, wallet, deliveries] = await Promise.all([
      supabase.from(table).select("*").eq("id", id).maybeSingle(),
      supabase
        .from("users_wallet")
        .select("balance, currency, updated_at")
        .eq("user_id", id)
        .maybeSingle(),
      supabase
        .from("deliveries")
        .select(DELIVERY_FIELDS)
        .eq(deliveryColumn, id)
        .order("created_at", { ascending: false })
        .limit(10),
    ]);

    if (profile.error) {
      console.error("User detail profile error:", profile.error);
      return res.status(500).json({ error: "Failed to load profile" });
    }
    if (!profile.data) {
      return res.status(404).json({ error: "Account not found" });
    }

    const recent = deliveries.data ?? [];
    const deliveryIds = recent.map((d) => d.id);

    // Money trail for just these ten trips — ledger has no profile FK.
    const ledger = deliveryIds.length
      ? await supabase
          .from("ledger_entries")
          .select("id, delivery_id, amount_kobo, type, note, created_at")
          .in("delivery_id", deliveryIds)
          .order("created_at", { ascending: false })
          .limit(50)
      : { data: [], error: null };

    return res.status(200).json({
      role,
      profile: pick(profile.data as Row, role === "rider" ? RIDER_FIELDS : CUSTOMER_FIELDS),
      // Wallet rows are keyed by user_id; a rider may legitimately have none.
      wallet: wallet.data
        ? {
            balance: Number(wallet.data.balance ?? 0),
            currency: wallet.data.currency ?? "NGN",
            updated_at: wallet.data.updated_at ?? null,
          }
        : null,
      walletAvailable: !wallet.error,
      deliveries: recent,
      totalDeliveries: recent.length,
      ledger: ledger.data ?? [],
      ledgerAvailable: !ledger.error,
      // Ten-trip window, stated in the payload so the UI can say so plainly.
      ledgerScope: "recent_deliveries",
    });
  } catch (err) {
    console.error("Admin user-detail error:", err);
    return res.status(500).json({ error: "Failed to load account" });
  }
}
