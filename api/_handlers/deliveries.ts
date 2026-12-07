import type { VercelRequest, VercelResponse } from "@vercel/node";
import { requireRole } from "../_lib/roles.js";
import { applyCors, corsHeaders, handleCorsOptions } from "../_lib/cors.js";
import { getSupabase } from "../_lib/supabase.js";

/**
* GET: paginated live deliveries, newest first. Any authenticated non-reserved
* role may read (ops live ops, finance read, super_admin full).
* Query: status (exact enum value, or "all"/absent), search (pickup/dropoff
* address), limit, offset. Server-paginated with exact total.
* Read-only: no status transitions here (those change money/role rules).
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
const rawStatus = typeof req.query.status === "string" ? req.query.status.trim() : "";
const status = rawStatus && rawStatus !== "all" ? rawStatus : "";
const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
const limit = Math.min(parseInt(String(req.query.limit ?? "25"), 10) || 25, 100);
const offset = parseInt(String(req.query.offset ?? "0"), 10) || 0;

let query = supabase
.from("deliveries")
.select(
"id, rider_id, user_id, pickup_address, dropoff_address, parcel_size, status, total_cost, amount_paid, payment_method, payment_status, distance, created_at, updated_at, completed_at",
{ count: "exact" },
)
.order("created_at", { ascending: false })
.range(offset, offset + limit - 1);

if (status) query = query.eq("status", status);
const safeSearch = search.replace(/[(),]/g, " ").slice(0, 80);
if (safeSearch) {
query = query.or(
`pickup_address.ilike.%${safeSearch}%,dropoff_address.ilike.%${safeSearch}%`,
);
}

const { data: rows, count, error } = await query;

if (error) {
console.error("Deliveries fetch error:", error);
return res.status(500).json({ error: "Failed to load deliveries" });
}

const list = rows ?? [];
const userIds = [...new Set(list.map((d) => d.user_id).filter(Boolean))];
const riderIds = [...new Set(list.map((d) => d.rider_id).filter(Boolean))];

let userNames: Record<string, string> = {};
let riderNames: Record<string, string> = {};

if (userIds.length > 0) {
const { data } = await supabase.from("users").select("id, full_name").in("id", userIds);
for (const u of data ?? []) userNames[u.id] = u.full_name ?? "Customer";
}
if (riderIds.length > 0) {
const { data } = await supabase.from("riders").select("id, full_name").in("id", riderIds);
for (const r of data ?? []) riderNames[r.id] = r.full_name ?? "Rider";
}

const deliveries = list.map((d) => ({
...d,
customer_name: d.user_id ? (userNames[d.user_id] ?? null) : null,
rider_name: d.rider_id ? (riderNames[d.rider_id] ?? null) : null,
}));

return res.status(200).json({ deliveries, total: count ?? deliveries.length });
} catch (err) {
console.error("Admin deliveries error:", err);
return res.status(500).json({ error: "Failed to load deliveries" });
}
}
