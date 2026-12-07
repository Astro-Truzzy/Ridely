import type { VercelRequest, VercelResponse } from "@vercel/node";
import { requireRole } from "../_lib/roles.js";
import { applyCors, corsHeaders, handleCorsOptions } from "../_lib/cors.js";
import { getSupabase } from "../_lib/supabase.js";

/**
 * GET /api/admin/audit — searchable, paginated audit log.
 * super_admin only (admin area). ops/finance get 403 — this is the
 * Phase 2 acceptance proof: a hidden link is convenience, this is the gate.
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

  const role = requireRole(req, res);
  if (!role) return;
  if (role !== "super_admin") {
    return res.status(403).json({ error: 'Forbidden for role "ops"/"finance"' });
  }

  try {
    const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
    const entity = typeof req.query.entity === "string" ? req.query.entity.trim() : "";
    const limit = Math.min(parseInt(String(req.query.limit ?? "25"), 10) || 25, 100);
    const offset = parseInt(String(req.query.offset ?? "0"), 10) || 0;

    const supabase = getSupabase();
    let query = supabase
      .from("admin_audit_log")
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (entity) query = query.eq("entity", entity);
    if (search) {
      query = query.or(
        `action.ilike.%${search}%,entity.ilike.%${search}%,entity_id.ilike.%${search}%,reason.ilike.%${search}%,actor_role.ilike.%${search}%`,
      );
    }

    const { data, count, error } = await query;
    if (error) {
      // Table not created yet — graceful, same envelope as metric panels.
      if (error.code === "42P01") {
        return res.status(200).json({ rows: [], total: 0, available: false });
      }
      console.error("Audit fetch error:", error);
      return res.status(500).json({ error: "Failed to load audit log" });
    }

    return res.status(200).json({ rows: data ?? [], total: count ?? 0, available: true });
  } catch (err) {
    console.error("Admin audit error:", err);
    return res.status(500).json({ error: "Failed to load audit log" });
  }
}
