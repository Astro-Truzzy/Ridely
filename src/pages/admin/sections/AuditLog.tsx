import { useEffect, useMemo, useState } from "react";
import DataTable, { type DataColumn } from "../components/DataTable";
import { TagPill } from "../components/StatusPill";
import DetailDrawer, { DetailField, DetailSection } from "../components/DetailDrawer";
import AuditDiff from "../components/AuditDiff";
import Section from "../components/Section";
import { PanelUnavailable } from "../components/PanelState";
import { useAdminQuery } from "../lib/query";
import { useAuditList, type AuditRow } from "../lib/audit";
import { formatDate } from "../format";
import "../admin-tokens.css";

const PAGE_SIZE = 25;

function columns(): DataColumn<AuditRow>[] {
  return [
    {
      key: "when",
      label: "When",
      render: (r) => <span className="whitespace-nowrap">{formatDate(r.created_at)}</span>,
    },
    {
      key: "actor",
      label: "Actor",
      render: (r) => <TagPill label={r.actor_role} />,
    },
    { key: "action", label: "Action", render: (r) => <span className="adm-mono">{r.action}</span> },
    {
      key: "entity",
      label: "Entity",
      render: (r) => (
        <span>
          {r.entity}
          {r.entity_id && <span className="adm-meta adm-mono block">{r.entity_id.slice(0, 8)}…</span>}
        </span>
      ),
    },
    {
      key: "reason",
      label: "Reason",
      render: (r) => <span style={{ color: "var(--text-muted)" }}>{r.reason ?? "—"}</span>,
    },
  ];
}

/**
 * Append-only audit view. Super-admin only (server 403s everyone else);
 * searchable, paginated. Clicking a row opens a read-only detail drawer —
 * the entry plus a field-level before/after diff.
 */
export default function AuditLog({ onAuthError }: { onAuthError: () => void }) {
  const { get, getInt, set } = useAdminQuery();
  const search = get("audit_q");
  const entity = get("audit_entity");
  const page = getInt("audit_page", 0);
  const detailId = get("audit_detail") || null;
  const [debounced, setDebounced] = useState(search);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(search), 300);
    return () => clearTimeout(t);
  }, [search]);

  const { rows, total, loading, forbidden, error } = useAuditList({
    search: debounced,
    entity,
    page,
    pageSize: PAGE_SIZE,
    onAuthError,
  });

  const detail = rows.find((r) => r.id === detailId) ?? null;
  const cols = useMemo(() => columns(), []);
  const filtered = search.trim() !== "" || entity !== "";

  if (forbidden) {
    return (
      <Section title="Audit log" subtitle="Append-only record of every write">
        <PanelUnavailable label="Audit log is restricted to super_admin. Your role cannot view this list." />
      </Section>
    );
  }

  return (
    <Section
      title="Audit log"
      subtitle={`${total} ${total === 1 ? "entry" : "entries"} · append-only, from day one`}
      actions={
        <div className="flex gap-2">
          <input
            type="search"
            placeholder="Search action, entity, reason…"
            aria-label="Search audit log"
            value={search}
            onChange={(e) => set({ audit_q: e.target.value })}
            className="adm-input w-full sm:w-64"
          />
          <select
            value={entity}
            onChange={(e) => set({ audit_entity: e.target.value })}
            aria-label="Filter by entity"
            className="adm-input w-auto"
          >
            <option value="">All entities</option>
            <option value="rider">Riders</option>
            <option value="customer">Customers</option>
            <option value="withdrawal">Withdrawals</option>
            <option value="finance">Finance</option>
          </select>
        </div>
      }
    >
      {error && (
        <p className="adm-dense mb-3" style={{ color: "var(--danger)" }}>
          {error}
        </p>
      )}
      <DataTable
        columns={cols}
        rows={rows}
        rowKey={(r) => r.id}
        total={total}
        page={page}
        pageSize={PAGE_SIZE}
        onPage={(p) => set({ audit_page: p === 0 ? null : p }, { resetPage: false })}
        selectedKey={detailId}
        onRowClick={(r) => set({ audit_detail: r.id }, { resetPage: false })}
        rowHint={(r) => `${r.reason ?? "no reason"} · ${r.ip ?? "no ip"}`}
        loading={loading}
        filtered={filtered}
        emptyTitle="No audit entries yet"
        emptyHint="Writes appear here first — approve a rider to see the first entry."
        emptyAction={
          filtered ? (
            <button type="button" className="adm-btn adm-btn-secondary" onClick={() => set({ audit_q: null, audit_entity: null })}>
              Clear filters
            </button>
          ) : undefined
        }
      />
      <DetailDrawer
        open={detail !== null}
        title={detail ? `${detail.entity} · ${detail.action}` : "Audit entry"}
        subtitle={detail ? formatDate(detail.created_at) : undefined}
        onClose={() => set({ audit_detail: null }, { resetPage: false })}
      >
        {detail && (
          <>
            <DetailSection title="Entry">
              <div className="grid grid-cols-2 gap-3">
                <DetailField label="Actor" value={<TagPill label={detail.actor_role} />} />
                <DetailField label="Entity" value={detail.entity} />
                <DetailField label="Entity id" value={<span className="adm-mono">{detail.entity_id ?? "—"}</span>} />
                <DetailField label="IP" value={<span className="adm-mono">{detail.ip ?? "—"}</span>} />
                <DetailField label="Recorded" value={formatDate(detail.created_at)} />
                <DetailField label="Reason" value={detail.reason ?? "—"} />
              </div>
            </DetailSection>
            <DetailSection title="Changed fields">
              <AuditDiff before={detail.before_data} after={detail.after_data} />
            </DetailSection>
          </>
        )}
      </DetailDrawer>
    </Section>
  );
}
