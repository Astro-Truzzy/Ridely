import type { VercelRequest, VercelResponse } from "@vercel/node";

// Catch-all router for /api/admin/* — collapses every admin endpoint into a
// single Serverless Function so the project stays within Vercel Hobby's
// 12-functions-per-deployment limit. The handlers themselves live in
// api/_handlers/ (underscore-prefixed paths are never routed by Vercel), and
// each handler still owns its own auth, CORS, and method checks, so every
// URL and behavior is unchanged.
import appUsers from "../_handlers/app-users.js";
import audit from "../_handlers/audit.js";
import deliveries from "../_handlers/deliveries.js";
import deliveryDetail from "../_handlers/delivery-detail.js";
import ledger from "../_handlers/ledger.js";
import login from "../_handlers/login.js";
import metrics from "../_handlers/metrics.js";
import riderVerifications from "../_handlers/rider-verifications.js";
import stats from "../_handlers/stats.js";
import userDetail from "../_handlers/user-detail.js";
import waitlist from "../_handlers/waitlist.js";
import wallets from "../_handlers/wallets.js";

type Handler = (req: VercelRequest, res: VercelResponse) => unknown;

const routes: Record<string, Handler> = {
  "app-users": appUsers,
  audit,
  deliveries,
  "delivery-detail": deliveryDetail,
  ledger,
  login,
  metrics,
  "rider-verifications": riderVerifications,
  stats,
  "user-detail": userDetail,
  waitlist,
  wallets,
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Parse the slug from the raw URL — the deployed runtime doesn't reliably
  // populate req.query.route for catch-all functions.
  const querySlug = Array.isArray(req.query.route)
    ? req.query.route[0]
    : req.query.route;
  const pathSlug = req.url
    ? decodeURIComponent(req.url.split("?")[0]).split("/").filter(Boolean).pop()
    : undefined;
  const slug = querySlug || pathSlug;
  const fn = slug ? routes[slug] : undefined;
  if (!fn) {
    return res.status(404).json({ error: `Unknown admin endpoint: ${slug ?? ""}` });
  }
  return fn(req, res);
}