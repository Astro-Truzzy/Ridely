import type { VercelRequest, VercelResponse } from "@vercel/node";
import { clientIp, logAudit, requireRole, requireWrite } from "../_lib/roles.js";
import { applyCors, corsHeaders, handleCorsOptions } from "../_lib/cors.js";
import { getSupabase } from "../_lib/supabase.js";
import type { AdminRole } from "../_lib/auth.js";

type ReviewBody = {
action: "approve" | "reject";
rider_id: string;
admin_notes?: string;
};

/**
* GET: any authenticated non-reserved role (finance included, read-only).
* Query: status=pending|verified|rejected|all (default pending),
* search (name/email/phone), limit, offset. Server-paginated.
* POST: verification area (super_admin, ops). Finance gets 403 from the
* server — the actual gate, not hidden buttons. Every decision is audited.
*/
export default async function handler(req: VercelRequest, res: VercelResponse) {
const headers = corsHeaders(req.headers.origin, "GET, POST, OPTIONS");

if (req.method === "OPTIONS") {
return handleCorsOptions(res, headers);
}

applyCors(res, headers);

let reviewer: AdminRole | null = null;
if (req.method === "POST") {
reviewer = requireWrite(req, res, "verification");
if (!reviewer) return;
} else if (!requireRole(req, res)) {
return;
}

const supabase = getSupabase();

try {
if (req.method === "GET") {
const rawStatus = typeof req.query.status === "string" ? req.query.status.trim() : "pending";
const status = rawStatus === "verified" || rawStatus === "rejected" || rawStatus === "all" ? rawStatus : "pending";
const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
const limit = Math.min(parseInt(String(req.query.limit ?? "25"), 10) || 25, 100);
const offset = parseInt(String(req.query.offset ?? "0"), 10) || 0;
let ridersQuery = supabase.from("riders").select("id, email, full_name, phone, vehicle_type, plate_number, account_verification_status, created_at, updated_at", { count: "exact" }).order("updated_at", { ascending: false }).range(offset, offset + limit - 1);
if (status !== "all") ridersQuery = ridersQuery.eq("account_verification_status", status);
const safeSearch = search.replace(/[(),]/g, " ").slice(0, 80);
if (safeSearch) ridersQuery = ridersQuery.or(`full_name.ilike.%${safeSearch}%,email.ilike.%${safeSearch}%,phone.ilike.%${safeSearch}%`);
const { data: riders, count, error: ridersError } = await ridersQuery;

if (ridersError) {
console.error("Pending riders fetch error:", ridersError);
return res.status(500).json({ error: "Failed to load pending riders" });
}

const riderIds = (riders ?? []).map((r) => r.id);
let documents: Array<{
id: string;
rider_id: string;
document_type: string;
file_path: string;
file_name: string | null;
review_status: string;
admin_notes: string | null;
created_at: string;
signed_url?: string | null;
}> = [];

if (riderIds.length > 0) {
const { data: docs, error: docsError } = await supabase
.from("rider_verification_documents")
.select(
"id, rider_id, document_type, file_path, file_name, review_status, admin_notes, created_at",
)
.in("rider_id", riderIds)
.order("created_at", { ascending: true });

if (docsError) {
console.error("Verification docs fetch error:", docsError);
return res
.status(500)
.json({ error: "Failed to load verification documents" });
}

documents = docs ?? [];

// Signed URLs for private storage (best-effort per file)
documents = await Promise.all(
documents.map(async (doc) => {
try {
const { data: signed } = await supabase.storage
.from("rider-verification-docs")
.createSignedUrl(doc.file_path, 60 * 30);
return { ...doc, signed_url: signed?.signedUrl ?? null };
} catch {
return { ...doc, signed_url: null };
}
}),
);
}

const applications = (riders ?? []).map((rider) => ({
...rider,
documents: documents.filter((d) => d.rider_id === rider.id),
}));

return res.status(200).json({
applications,
total: count ?? applications.length,
});
}

if (req.method === "POST") {
const body = (req.body ?? {}) as ReviewBody;
const action = body.action;
const riderId = typeof body.rider_id === "string" ? body.rider_id.trim() : "";
const adminNotes =
typeof body.admin_notes === "string" ? body.admin_notes.trim() : "";

if (!riderId || (action !== "approve" && action !== "reject")) {
return res.status(400).json({
error: 'Body must include rider_id and action "approve" | "reject"',
});
}

const nextStatus = action === "approve" ? "verified" : "rejected";
const docStatus = action === "approve" ? "approved" : "rejected";

// Capture before-state for the audit entry.
const { data: before } = await supabase
.from("riders")
.select("id, account_verification_status")
.eq("id", riderId)
.maybeSingle();

const { data: rider, error: riderError } = await supabase
.from("riders")
.update({
account_verification_status: nextStatus,
updated_at: new Date().toISOString(),
})
.eq("id", riderId)
.eq("account_verification_status", "pending")
.select("id, account_verification_status")
.maybeSingle();

if (riderError) {
console.error("Rider review update error:", riderError);
return res.status(500).json({ error: "Failed to update rider" });
}
if (!rider) {
return res.status(404).json({
error: "Pending rider application not found",
});
}

const docUpdate: Record<string, unknown> = {
review_status: docStatus,
updated_at: new Date().toISOString(),
};
if (adminNotes) docUpdate.admin_notes = adminNotes;

const { error: docsError } = await supabase
.from("rider_verification_documents")
.update(docUpdate)
.eq("rider_id", riderId)
.eq("review_status", "pending");

if (docsError) {
console.error("Doc review update error:", docsError);
return res.status(500).json({
error: "Rider updated but failed to update documents",
rider,
});
}

await logAudit(supabase, {
actor_role: reviewer ?? "super_admin",
action: `rider_verification.${action}`,
entity: "rider",
entity_id: riderId,
before: before ?? null,
after: rider,
reason: adminNotes || null,
ip: clientIp(req),
});

return res.status(200).json({
success: true,
rider_id: riderId,
account_verification_status: nextStatus,
});
}

return res.status(405).json({ error: "Method not allowed" });
} catch (err) {
console.error("Admin rider-verifications error:", err);
return res.status(500).json({ error: "Failed to process request" });
}
}
