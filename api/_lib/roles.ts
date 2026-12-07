import type { VercelRequest, VercelResponse } from "@vercel/node";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  getBearerToken,
  getTokenRole,
  type AdminRole,
} from "./auth.js";

export type { AdminRole };

/**
 * Role model (Phase 2). Enforcement lives here on the server — hiding a
 * button in the UI is convenience, this is the actual gate.
 *
 * - Riders + verification: super_admin full, ops full, finance read
 * - Live operations:      super_admin full, ops full, finance read
 * - Finance + payouts:     super_admin full + config, finance approve/deny, ops read
 * - Roles, audit, invites: super_admin only
 * - support: modeled now, screens reserved — denied everywhere with 403.
 */

export type WriteArea = "verification" | "finance" | "users" | "admin";

const WRITE_ALLOW: Record<WriteArea, AdminRole[]> = {
  verification: ["super_admin", "ops"],
  finance: ["super_admin", "finance"],
  users: ["super_admin"],
  admin: ["super_admin"],
};

/** Any authenticated, non-reserved role may read. Writes check WRITE_ALLOW. */
export function requireRole(
  req: VercelRequest,
  res: VercelResponse,
): AdminRole | null {
  const role = getTokenRole(getBearerToken(req));
  if (!role) {
    res.status(401).json({ error: "Unauthorized" });
    return null;
  }
  if (role === "support") {
    res.status(403).json({ error: "Support console is reserved — no access yet" });
    return null;
  }
  return role;
}

/** Write gate for one area. Sends 401/403 and returns null on denial. */
export function requireWrite(
  req: VercelRequest,
  res: VercelResponse,
  area: WriteArea,
): AdminRole | null {
  const role = requireRole(req, res);
  if (!role) return null;
  if (!WRITE_ALLOW[area].includes(role)) {
    res.status(403).json({ error: `Forbidden for role "${role}"` });
    return null;
  }
  return role;
}

export function clientIp(req: VercelRequest): string | null {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.length > 0) return fwd.split(",")[0].trim();
  return null;
}

export interface AuditEntry {
  actor_role: string;
  action: string;
  entity: string;
  entity_id?: string | null;
  before?: unknown;
  after?: unknown;
  reason?: string | null;
  ip?: string | null;
}

/**
 * Append-only audit write. Best-effort by design: if the Phase 2 migration
 * hasn't been applied yet the main action must keep working (same graceful
 * pattern as the metric RPCs) — the failure is logged, never thrown.
 */
export async function logAudit(
  supabase: SupabaseClient,
  entry: AuditEntry,
): Promise<void> {
  try {
    const { error } = await supabase.from("admin_audit_log").insert({
      actor_role: entry.actor_role,
      action: entry.action,
      entity: entry.entity,
      entity_id: entry.entity_id ?? null,
      before_data: entry.before ?? null,
      after_data: entry.after ?? null,
      reason: entry.reason ?? null,
      ip: entry.ip ?? null,
    });
    if (error) console.error(`Audit insert failed (${entry.action} ${entry.entity}):`, error.message);
  } catch (err) {
    console.error(`Audit insert threw (${entry.action} ${entry.entity}):`, err);
  }
}
