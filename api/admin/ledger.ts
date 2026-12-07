import type { VercelRequest, VercelResponse } from "@vercel/node";
import { requireRole } from "../_lib/roles.js";
import { applyCors, corsHeaders, handleCorsOptions } from "../_lib/cors.js";
import { getSupabase } from "../_lib/supabase.js";

/**
 * GET /api/admin/ledger — read-only, paginated ledger_entries feed.
 * Any authenticated non-reserved role may read (ops/finance/super_admin).
 * There is deliberately NO POST/PUT/DELETE: money is append-only and this
 * console never writes ledger rows (no credit, debit, adjustment, or payout
 * mutation exists here). Query: type (exact), search (note/type), limit,
 * offset. ledger_entries has NO user/rider FK (links via delivery_id /
 * payout_id only), so filtering is by entry fields, not profile.
 */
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

  const supabase = getSupabase();

  try {
    const rawType = typeof req.query.type === "string" ? req.query.type.trim() : "";
    const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
    const limit = Math.min(parseInt(String(req.query.limit ?? "25"), 10) || 25, 100);
    const offset = parseInt(String(req.query.offset ?? "0"), 10) || 0;

    let query = supabase
      .from("ledger_entries")
      .select("id, delivery_id, payout_id, currency, amount_kobo, type, note, created_at", {
        count: "exact",
      })
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (rawType) query = query.eq("type", rawType);
    const safeSearch = search.replace(/[(),]/g, " ").slice(0, 80);
    if (safeSearch) {
      query = query.or(
        `note.ilike.%${safeSearch}%,type.ilike.%${safeSearch}%,currency.ilike.%${safeSearch}%`,
      );
    }

    const { data, count, error } = await query;

    if (error) {
      // Table missing (42P01) — graceful envelope, not an error.
      if (error.code === "42P01" || /relation .* does not exist/i.test(error.message)) {
        return res.status(200).json({ available: false, entries: [], total: 0 });
      }
      console.error("Ledger fetch error:", error);
      return res.status(500).json({ error: "Failed to load ledger entries" });
    }

    return res.status(200).json({
      available: true,
      entries: data ?? [],
      total: count ?? 0,
    });
  } catch (err) {
    console.error("Admin ledger error:", err);
    return res.status(500).json({ error: "Failed to load ledger entries" });
  }
}
