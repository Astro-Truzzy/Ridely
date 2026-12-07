import { useCallback, useEffect, useState } from "react";
import { ScrollText } from "lucide-react";
import { fetchAdminLedger, type LedgerEntry } from "../../../Lib/admin";
import Section from "../components/Section";
import DataTable, { type DataColumn } from "../components/DataTable";
import { TagPill } from "../components/StatusPill";
import { PanelUnavailable } from "../components/PanelState";
import { useAdminQuery } from "../lib/query";
import { formatDate, formatKobo } from "../format";

const PAGE_SIZE = 25;

const TYPE_OPTIONS = [
  { id: "", label: "All types" },
  { id: "credit", label: "Credits" },
  { id: "debit", label: "Debits" },
  { id: "payout", label: "Payouts" },
  { id: "adjustment", label: "Adjustments" },
];

/**
 * Money trail: append-only ledger, paginated, filters by type + free text.
 * Read-only by construction — there is no POST, no edit, no delete path.
 */
export default function LedgerTrail({ onAuthError }: { onAuthError: () => void }) {
  const { get, getInt, set } = useAdminQuery();
  const typeFilter = get("ledger_type");
  const search = get("ledger_q");
  const page = getInt("ledger_page", 0);
  const [debounced, setDebounced] = useState(search);
  const [rows, setRows] = useState<LedgerEntry[]>([]);
  const [total, setTotal] = useState(0);
  const [available, setAvailable] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(search), 300);
    return () => clearTimeout(t);
  }, [search]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchAdminLedger({
        type: typeFilter || undefined,
        search: debounced,
        limit: PAGE_SIZE,
        offset: page * PAGE_SIZE,
      });
      setRows(res.entries);
      setTotal(res.total);
      setAvailable(res.available);
    } catch (err) {
      if (err instanceof Error && err.message === "Unauthorized") onAuthError();
    } finally {
      setLoading(false);
    }
  }, [typeFilter, debounced, page, onAuthError]);

  useEffect(() => {
    load();
  }, [load]);

  const columns: DataColumn<LedgerEntry>[] = [
    {
      key: "when",
      label: "When",
      render: (e) => <span className="whitespace-nowrap">{formatDate(e.created_at)}</span>,
    },
    {
      key: "type",
      label: "Type",
      render: (e) => <TagPill label={e.type} />,
    },
    {
      key: "amount",
      label: "Amount",
      numeric: true,
      render: (e) => <span className="font-medium">{formatKobo(e.amount_kobo)}</span>,
    },
    {
      key: "refs",
      label: "Refs",
      render: (e) => (
        <span className="adm-meta adm-mono block truncate max-w-[220px]">
          {[e.delivery_id?.slice(0, 8), e.payout_id?.slice(0, 8)].filter(Boolean).join(" · ") || "—"}
        </span>
      ),
    },
    {
      key: "note",
      label: "Note",
      render: (e) => (
        <span className="block truncate max-w-[280px]" style={{ color: "var(--text-muted)" }}>
          {e.note ?? "—"}
        </span>
      ),
    },
  ];

  const filtered = search.trim() !== "" || typeFilter !== "";

  return (
    <Section
      title="Ledger trail"
      subtitle={`${total} ${total === 1 ? "entry" : "entries"} · append-only, read-only`}
      icon={<ScrollText className="w-5 h-5" />}
      actions={
        <div className="flex gap-2">
          <input
            type="search"
            placeholder="Search note, type, refs…"
            aria-label="Search ledger"
            value={search}
            onChange={(e) => set({ ledger_q: e.target.value })}
            className="adm-input w-full sm:w-56"
          />
          <select
            value={typeFilter}
            onChange={(e) => set({ ledger_type: e.target.value })}
            aria-label="Filter by entry type"
            className="adm-input w-auto"
          >
            {TYPE_OPTIONS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      }
    >
      {!available ? (
        <PanelUnavailable label="Ledger entries aren’t connected yet." />
      ) : (
        <DataTable
          columns={columns}
          rows={rows}
          rowKey={(e) => e.id}
          total={total}
          page={page}
          pageSize={PAGE_SIZE}
          onPage={(p) => set({ ledger_page: p === 0 ? null : p }, { resetPage: false })}
          loading={loading}
          filtered={filtered}
          emptyTitle="No ledger entries yet"
          emptyHint="Ledger rows appear here once money moves."
          emptyAction={
            filtered ? (
              <button
                type="button"
                className="adm-btn adm-btn-secondary"
                onClick={() => set({ ledger_q: null, ledger_type: null })}
              >
                Clear filters
              </button>
            ) : undefined
          }
        />
      )}
    </Section>
  );
}
