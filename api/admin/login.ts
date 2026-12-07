import type { VercelRequest, VercelResponse } from "@vercel/node";
import {
  createAdminToken,
  verifyPassword,
  type AdminRole,
  ADMIN_ROLES,
  isAdminRole,
} from "../_lib/auth.js";
import { applyCors, corsHeaders, handleCorsOptions } from "../_lib/cors.js";
import { clientIp } from "../_lib/roles.js";

/**
 * In-memory per-IP fixed window: 10 attempts per 10 minutes. Best-effort —
 * resets on cold start, which is fine for a 3-person console. Returns
 * true when the caller should proceed, sends 429 and returns false when
 * the window is exhausted.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 10;
const attempts = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string | null, res: VercelResponse): boolean {
  const key = ip ?? "unknown";
  const now = Date.now();
  const slot = attempts.get(key);
  if (!slot || slot.resetAt <= now) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  slot.count += 1;
  if (slot.count > MAX_ATTEMPTS) {
    const retryAfter = Math.ceil((slot.resetAt - now) / 1000);
    res.setHeader("Retry-After", String(retryAfter));
    res.status(429).json({ error: "Too many attempts. Try again later." });
    return false;
  }
  return true;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const headers = corsHeaders(req.headers.origin, "POST, OPTIONS");

  if (req.method === "OPTIONS") {
    return handleCorsOptions(res, headers);
  }

  applyCors(res, headers);

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    if (!checkRateLimit(clientIp(req), res)) return;
    if (!process.env.ADMIN_PASSWORD) {
      console.error("Admin login misconfigured: ADMIN_PASSWORD is not set");
      return res.status(500).json({ error: "Server is missing ADMIN_PASSWORD" });
    }

    const { password, role } = req.body ?? {};
    if (!password || typeof password !== "string") {
      return res.status(400).json({ error: "Password is required" });
    }

    const wantRole: AdminRole = isAdminRole(role) ? role : "super_admin";

    // Per-role passwords: OPS_PASSWORD / FINANCE_PASSWORD. Either may be
    // unset (invite not sent yet) — that role is then unreachable by design.
    const expected =
      wantRole === "ops"
        ? process.env.OPS_PASSWORD
        : wantRole === "finance"
          ? process.env.FINANCE_PASSWORD
          : process.env.ADMIN_PASSWORD;

    if (!expected) {
      const missing =
        wantRole === "ops"
          ? "OPS_PASSWORD"
          : wantRole === "finance"
            ? "FINANCE_PASSWORD"
            : "ADMIN_PASSWORD";
      console.error(`Admin login misconfigured: ${missing} is not set`);
      return res.status(500).json({ error: `Server is missing ${missing}` });
    }

    // Unknown roles are modeled but reserved — no functioning login.
    if (wantRole === ("support" as AdminRole) || !ADMIN_ROLES.includes(wantRole as AdminRole)) {
      return res.status(403).json({ error: "That console is reserved — no access yet" });
    }

    if (!verifyPassword(password, expected)) {
      return res.status(401).json({ error: "Invalid password" });
    }

    return res.status(200).json({ token: createAdminToken(wantRole), role: wantRole });
  } catch (err) {
    console.error("Admin login error:", err);
    return res.status(500).json({ error: "Login failed" });
  }
}
