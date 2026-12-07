import type { VercelRequest, VercelResponse } from "@vercel/node";
import { requireRole } from "../_lib/roles.js";
import { applyCors, corsHeaders, handleCorsOptions } from "../_lib/cors.js";
import { getSupabase } from "../_lib/supabase.js";
import { callRpc } from "../_lib/appMetrics.js";

const PANELS: Record<string, { rpc: string; args?: Record<string, unknown> }> = {
 overview: { rpc: "admin_overview" },
 earningsDay: { rpc: "admin_earnings_series", args: { p_bucket: "day" } },
 earningsWeek: { rpc: "admin_earnings_series", args: { p_bucket: "week" } },
 earningsMonth: { rpc: "admin_earnings_series", args: { p_bucket: "month" } },
 funnel: { rpc: "admin_delivery_funnel" },
 hotzonesDelivery: { rpc: "admin_hotzones", args: { p_kind: "delivery" } },
 hotzonesRider: { rpc: "admin_hotzones", args: { p_kind: "rider" } },
 leaderboards: { rpc: "admin_leaderboards" },
 activity: { rpc: "admin_recent_activity" },
};

/**
* Aggregated operational metrics for the admin dashboard. Every metric is
* computed by a SQL RPC (see supabase/admin-dashboard-setup.sql) and wrapped in
* an {available, data} envelope so one missing/failing RPC never 500s the page.
*
* `?x-metric=<key>` returns just that panel (one RPC). The dashboard fills
* panels in individually, so a single slow RPC can't time out the whole page
* (Vercel answers 504 when a function passes its limit).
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

const requested = typeof req.query.x_metric === "string" ? req.query.x_metric.trim() : "";
if (requested) {
const panel = PANELS[requested];
if (!panel) return res.status(400).json({ error: `Unknown metric panel "${requested}"` });
const supabase = getSupabase();
return res.status(200).json({ [requested]: await callRpc(supabase, panel.rpc, panel.args) });
}

try {
const supabase = getSupabase();

const [
overview,
earningsDay,
earningsWeek,
earningsMonth,
funnel,
deliveryHotzones,
riderHotzones,
leaderboards,
activity,
] = await Promise.all([
callRpc(supabase, "admin_overview"),
callRpc(supabase, "admin_earnings_series", { p_bucket: "day" }),
callRpc(supabase, "admin_earnings_series", { p_bucket: "week" }),
callRpc(supabase, "admin_earnings_series", { p_bucket: "month" }),
callRpc(supabase, "admin_delivery_funnel"),
callRpc(supabase, "admin_hotzones", { p_kind: "delivery" }),
callRpc(supabase, "admin_hotzones", { p_kind: "rider" }),
callRpc(supabase, "admin_leaderboards"),
callRpc(supabase, "admin_recent_activity"),
]);

return res.status(200).json({
overview,
earnings: { day: earningsDay, week: earningsWeek, month: earningsMonth },
funnel,
hotzones: { delivery: deliveryHotzones, rider: riderHotzones },
leaderboards,
activity,
});
} catch (err) {
console.error("Admin metrics error:", err);
return res.status(500).json({ error: "Failed to load metrics" });
}
}
