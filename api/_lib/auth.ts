import { createHmac, timingSafeEqual } from "crypto";
import type { VercelRequest } from "@vercel/node";

const TOKEN_TTL_MS = 24 * 60 * 60 * 1000;

export type AdminRole = "super_admin" | "ops" | "finance" | "support";

export const ADMIN_ROLES: AdminRole[] = ["super_admin", "ops", "finance", "support"];

export function isAdminRole(value: unknown): value is AdminRole {
  return typeof value === "string" && (ADMIN_ROLES as string[]).includes(value);
}

function getAdminSecret(): string {
  const secret = process.env.ADMIN_SECRET ?? process.env.ADMIN_PASSWORD;
  if (!secret) throw new Error("Missing ADMIN_SECRET or ADMIN_PASSWORD");
  return secret;
}

/** Constant-time buffer comparison that tolerates length mismatch. */
function safeEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ba.length !== bb.length) {
    // Dummy compare to avoid leaking length via timing, then fail.
    const dummy = Buffer.alloc(Math.max(ba.length, bb.length));
    try {
      timingSafeEqual(dummy, dummy);
    } catch {
      /* unreachable */
    }
    return false;
  }
  return timingSafeEqual(ba, bb);
}

export function createAdminToken(role: AdminRole = "super_admin"): string {
  const payload = { exp: Date.now() + TOKEN_TTL_MS, role };
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = createHmac("sha256", getAdminSecret())
    .update(data)
    .digest("base64url");
  return `${data}.${sig}`;
}

function parsePayload(token: string): { exp: number; role?: unknown } | null {
  const [data] = token.split(".");
  if (!data) return null;
  try {
    return JSON.parse(Buffer.from(data, "base64url").toString()) as {
      exp: number;
      role?: unknown;
    };
  } catch {
    return null;
  }
}

export function verifyAdminToken(token: string | undefined): boolean {
  if (!token) return false;
  const [data, sig] = token.split(".");
  if (!data || !sig) return false;

  const expected = createHmac("sha256", getAdminSecret())
    .update(data)
    .digest("base64url");
  if (!safeEqual(sig, expected)) return false;

  const payload = parsePayload(token);
  return !!payload && payload.exp > Date.now();
}

/**
 * Role bound to a valid token. Legacy pre-Phase-2 tokens carry no role claim
 * and are treated as super_admin so rollout never locks out the current admin.
 */
export function getTokenRole(token: string | undefined): AdminRole | null {
  if (!verifyAdminToken(token)) return null;
  const payload = parsePayload(token!);
  if (payload && isAdminRole(payload.role)) return payload.role;
  return "super_admin";
}

export function getBearerToken(req: VercelRequest): string | undefined {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return undefined;
  return header.slice(7);
}

export function verifyAdminPassword(password: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  return safeEqual(password, expected);
}

/** Timing-safe check of a password against an arbitrary expected value. */
export function verifyPassword(password: string, expected: string | undefined): boolean {
  if (!expected) return false;
  return safeEqual(password, expected);
}
