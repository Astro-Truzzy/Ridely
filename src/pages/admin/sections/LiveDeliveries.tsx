import { useCallback, useEffect, useState } from "react";
import { Package } from "lucide-react";
import { fetchLiveDeliveries, type LiveDelivery } from "../../../Lib/admin";
import Section from "../components/Section";
import DataTable, { type DataColumn } from "../components/DataTable";
import StatusPill from "../components/StatusPill";
import DeliveryDrilldown from "../components/DeliveryDrilldown";
import { useAdminQuery } from "../lib/query";
import { formatDate, formatNaira } from "../format";

export type DeliveryStatusFilter = "all" | string;

const PAGE_SIZE = 15;

const STATUS_OPTIONS = [
  { id: "all", label: "All statuses" },
  { id: "pending", label: "Pending" },
  { id: "accepted", label: "Accepted" },
  { id: "picked_up", label: "Picked up" },
  { id: "in_transit", label: "In transit" },
  { id: "delivered", label: "Delivered" },
  { id: "cancelled", label: "Cancelled" },
];

function money(d: LiveDelivery): string {
  const v = d.total_cost ?? d.amount_paid;
  return v == null ? "—" : formatNaira(Number(v));
}

/**
 * Live operations: paginated deliveries, newest first, URL-driven
 * (status/search/page). Read-only — no status transitions in this phase;
 * those change money/role rules and need a separate decision.
 */
export default function LiveDeliveries({
  onAuthError,
}: {
  onAuthError: () => void;
}) {
  const { get, getInt, set } = useAdminQuery();
  const rawStatus = get("deliveries_status") || "all";
  const search = get("deliveries_q");
  const page = getInt("deliveries_page", 0);
  const detailId = get("delivery_detail") || null;
  const [debounced, setDebounced] = useState(search);
  const [rows, setRows] = useState<LiveDelivery[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setDebounced(search), 300);
    return () => clearTimeout(t);
  }, [search]);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetchLiveDeliveries({
        status: rawStatus === "all" ? undefined : rawStatus,
        search: debounced,
        limit: PAGE_SIZE,
        offset: page * PAGE_SIZE,
      });
      setRows(res.deliveries);
      setTotal(res.total);
    } catch (err) {
      if (err instanceof Error && err.message === "Unauthorized") onAuthError();
      else setError(err instanceof Error ? err.message : "Failed to load deliveries");
    } finally {
      setLoading(false);
    }
  }, [rawStatus, debounced, page, onAuthError]);

  useEffect(() => {
    load();
  }, [load]);

  const setStatus = (s: string) => set({ deliveries_status: s === "all" ? null : s });
  const filtered = search.trim() !== "" || rawStatus !== "all";

  const columns: DataColumn<LiveDelivery>[] = [
    {
      key: "route",
      label: "Route",
      render: (d) => (
        <span>
          <span className="block truncate max-w-[260px] font-medium">
            {d.pickup_address ?? "—"} → {d.dropoff_address ?? "—"}
          </span>
          <span className="adm-meta block truncate max-w-[260px]">
            {d.customer_name ?? "Customer"} · {d.rider_name ?? "Unassigned"}
          </span>
        </span>
      ),
    },
    { key: "status", label: "Status", render: (d) => <StatusPill status={d.status} /> },
    {
      key: "value",
      label: "Value",
      numeric: true,
      render: (d) => <span className="font-medium">{money(d)}</span>,
    },
    {
      key: "created",
      label: "Created",
      render: (d) => <span className="whitespace-nowrap adm-meta">{formatDate(d.created_at)}</span>,
    },
  ];

  return (
    <Section
      title="Live deliveries"
      subtitle={`${total} deliver${total === 1 ? "y" : "ies"} · newest first`}
      icon={<Package className="w-5 h-5" />}
      actions={
        <div className="flex gap-2">
          <input
            type="search"
            placeholder="Search pickup / dropoff…"
            aria-label="Search deliveries"
            value={search}
            onChange={(e) => set({ deliveries_q: e.target.value })}
            className="adm-input w-full sm:w-56"
          />
          <select
            value={rawStatus}
            onChange={(e) => setStatus(e.target.value)}
            aria-label="Filter by status"
            className="adm-input w-auto"
          >
            {STATUS_OPTIONS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      }
    >
      {error && (
        <div
          role="alert"
          className="adm-panel px-4 py-3 mb-3 flex items-start gap-3"
          style={{ borderColor: "var(--danger)" }}
        >
          <p className="adm-dense" style={{ color: "var(--danger)" }}>
            {error}
          </p>
          <button
            type="button"
            className="adm-btn adm-btn-secondary ml-auto shrink-0"
            onClick={load}
          >
            Retry
          </button>
        </div>
      )}
      <DataTable
        columns={columns}
        rows={rows}
        rowKey={(d) => d.id}
        total={total}
        page={page}
        pageSize={PAGE_SIZE}
        onPage={(p) => set({ deliveries_page: p === 0 ? null : p }, { resetPage: false })}
        selectedKey={detailId}
        onRowClick={(d) => set({ delivery_detail: d.id }, { resetPage: false })}
        loading={loading}
        filtered={filtered}
        emptyTitle="No deliveries found"
        emptyHint="Deliveries appear here once customers book."
        emptyAction={
          filtered ? (
            <button
              type="button"
              className="adm-btn adm-btn-secondary"
              onClick={() => set({ deliveries_q: null, deliveries_status: null })}
            >
              Clear filters
            </button>
          ) : undefined
        }
      />
      <DeliveryDrilldown
        id={detailId}
        onClose={() => set({ delivery_detail: null }, { resetPage: false })}
        onAuthError={onAuthError}
      />
    </Section>
  );
}
