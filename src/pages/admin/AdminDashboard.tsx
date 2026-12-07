import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import {
clearAdminToken,
fetchMetricPanel,
METRIC_KEYS,
foldMetric,
type MetricKey,
type MetricPanel,
fetchDashboardStats,
fetchPendingRiderVerifications,
fetchWaitlistSignups,
type AppMetrics,
type DashboardStats,
type WaitlistSignup,
} from "../../Lib/admin";
import { useAdminQuery } from "./lib/query";
import {
AdminSessionProvider,
canWrite,
useAdminSession,
} from "./session";
import Shell, { resolveSection } from "./components/Shell";
import type { SectionId } from "./nav";
import Overview from "./sections/Overview";
import Users from "./sections/Users";
import Deliveries from "./sections/Deliveries";
import LiveDeliveries from "./sections/LiveDeliveries";
import Finance from "./sections/Finance";
import Verification from "./sections/Verification";
import Traffic from "./sections/Traffic";
import AuditLog from "./sections/AuditLog";

function DashboardInner() {
const navigate = useNavigate();
const { token, role, signOut } = useAdminSession();
const { get, set } = useAdminQuery();
const active = resolveSection(get("tab"), role);

const [stats, setStats] = useState<DashboardStats | null>(null);
const [metrics, setMetrics] = useState<AppMetrics | null>(null);
const [signups, setSignups] = useState<WaitlistSignup[]>([]);
const [pendingCount, setPendingCount] = useState(0);
const [loading, setLoading] = useState(true);
const [refreshing, setRefreshing] = useState(false);
const [error, setError] = useState("");

const goToLogin = useCallback(() => {
clearAdminToken();
signOut();
navigate("/admin/login", { replace: true });
}, [navigate, signOut]);

const loadData = useCallback(async () => {
setRefreshing(true);
setError("");
try {
const [statsData, waitlistData] = await Promise.all([
fetchDashboardStats(),
fetchWaitlistSignups({}),
]);
setStats(statsData);
setSignups(waitlistData.signups);
try {
const pending = await fetchPendingRiderVerifications({ status: "pending", limit: 1, offset: 0 });
setPendingCount(pending.total);
} catch {
// Badge stays 0; verification section reports its own errors.
}
} catch (err) {
if (err instanceof Error && err.message === "Unauthorized") {
goToLogin();
return;
}
setError(err instanceof Error ? err.message : "Failed to load dashboard");
} finally {
setLoading(false);
setRefreshing(false);
}
}, [goToLogin]);

function writePanel(
target: AppMetrics,
key: MetricKey,
panel: MetricPanel<unknown>,
) {
switch (key) {
case "overview":
target.overview = panel as AppMetrics["overview"];
break;
case "earningsDay":
target.earnings.day = panel as AppMetrics["earnings"]["day"];
break;
case "earningsWeek":
target.earnings.week = panel as AppMetrics["earnings"]["week"];
break;
case "earningsMonth":
target.earnings.month = panel as AppMetrics["earnings"]["month"];
break;
case "funnel":
target.funnel = panel as AppMetrics["funnel"];
break;
case "hotzonesDelivery":
target.hotzones.delivery = panel as AppMetrics["hotzones"]["delivery"];
break;
case "hotzonesRider":
target.hotzones.rider = panel as AppMetrics["hotzones"]["rider"];
break;
case "leaderboards":
target.leaderboards = panel as AppMetrics["leaderboards"];
break;
case "activity":
target.activity = panel as AppMetrics["activity"];
break;
}
}

/**
 * Metrics load one panel per request so a slow RPC (one 504) leaves the other
 * panels working instead of blanking the dashboard. Panels render "connect"
 * state until theirs answers.
 */
const loadMetrics = useCallback(async () => {
const results = await Promise.allSettled(
METRIC_KEYS.map((key: MetricKey) => fetchMetricPanel(key)),
);
setMetrics((prev) => {
const next: AppMetrics = {
overview: { available: false },
earnings: { day: { available: false }, week: { available: false }, month: { available: false } },
funnel: { available: false },
hotzones: { delivery: { available: false }, rider: { available: false } },
leaderboards: { available: false },
activity: { available: false },
};
results.forEach((r, i) => {
const panel: MetricPanel<unknown> =
r.status === "fulfilled" ? r.value : { available: false };
writePanel(next, METRIC_KEYS[i], panel);
});
// A panel that failed to refresh keeps whatever was already on screen.
if (prev) for (const k of METRIC_KEYS) {
const fresh = foldMetric(k, next);
const old = foldMetric(k, prev);
if (old?.available && !fresh?.available) writePanel(next, k, old);
}
return next;
});
}, []);

useEffect(() => {
if (!token) {
navigate("/admin/login", { replace: true });
return;
}
loadData();
loadMetrics();
}, [token, loadData, loadMetrics, navigate]);

// Keep the tab param valid if the role changes (e.g. finance deep-links /admin?tab=users).
useEffect(() => {
const raw = get("tab");
if (raw && raw !== active) set({ tab: null }, { resetPage: false });
// eslint-disable-next-line react-hooks/exhaustive-deps
}, [role]);

const onSelect = useCallback(
(id: SectionId) => set({ tab: id === "overview" ? null : id }),
[set],
);

if (loading && !stats && !metrics) {
return (
<div className="min-h-screen flex items-center justify-center" style={{ background: "var(--canvas)" }}>
<p style={{ color: "var(--text-muted)" }}>Loading dashboard…</p>
</div>
);
}

const renderSection = () => {
switch (active) {
case "overview":
return <Overview stats={stats} metrics={metrics} />;
case "users":
return <Users metrics={metrics} signups={signups} role={role} onAuthError={goToLogin} />;
case "deliveries":
return (
<div className="space-y-8">
<Deliveries metrics={metrics} />
<LiveDeliveries onAuthError={goToLogin} />
</div>
);
case "finance":
return <Finance metrics={metrics} onAuthError={goToLogin} />;
case "verification":
return (
<Verification
canReview={canWrite(role, "verification")}
onCountChange={setPendingCount}
onAuthError={goToLogin}
/>
);
case "traffic":
return <Traffic stats={stats} />;
case "audit":
return role === "super_admin" ? (
<AuditLog onAuthError={goToLogin} />
) : (
<Overview stats={stats} metrics={metrics} />
);
}
};

return (
<Shell active={active} onSelect={onSelect} onRefresh={() => { loadData(); loadMetrics(); }} refreshing={refreshing} error={error} pendingVerifications={pendingCount}>
<Toaster
position="top-right"
toastOptions={{
style: {
background: "var(--surface-2)",
color: "var(--text)",
border: "1px solid var(--border)",
},
}}
/>
{renderSection()}
</Shell>
);
}

export default function AdminDashboard() {
return (
<AdminSessionProvider>
<DashboardInner />
</AdminSessionProvider>
);
}
