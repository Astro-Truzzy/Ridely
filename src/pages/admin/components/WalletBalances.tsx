import { useCallback, useEffect, useState } from "react";
import { Wallet } from "lucide-react";
import { fetchWalletBalances, type WalletHolder } from "../../../Lib/admin";
import Section from "./Section";
import DataTable, { type DataColumn } from "./DataTable";
import { PanelUnavailable } from "./PanelState";
import { useAdminQuery } from "../lib/query";
import { formatNaira } from "../format";

/**
 * Customer wallet balances, ordered by balance descending. Self-fetches (like
 * the Users table) so the Finance panel stays lean. Riders have no wallet, so
 * this is customers only. Driven by URL params via useAdminQuery: the shared
 * DataTable's search/page/sort state is bookmarkable.
 */
export default function WalletBalances({
  onAuthError,
}: {
  onAuthError: () => void;
}) {
  const { get, getInt, set } = useAdminQuery();
  const search = get("wallets_q");
  const page = getInt("wallets_page", 0);
  const [debounced, setDebounced] = useState(search);
  const [rows, setRows] = useState<WalletHolder[]>([]);
  const [total, setTotal] = useState(0);
  const [sum, setSum] = useState(0);
  const [available, setAvailable] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(search), 300);
    return () => clearTimeout(t);
  }, [search]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchWalletBalances({
        search: debounced,
        limit: 10,
        offset: page * 10,
      });
      setRows(res.rows);
      setTotal(res.total);
      setSum(res.sum);
      setAvailable(res.available);
    } catch (err) {
      if (err instanceof Error && err.message === "Unauthorized") onAuthError();
    } finally {
      setLoading(false);
    }
  }, [debounced, page, onAuthError]);

  useEffect(() => {
    load();
  }, [load]);

  const columns: DataColumn<WalletHolder & { rank: number }>[] = [
    {
      key: "rank",
      label: "#",
      numeric: true,
      render: (r) => <span style={{ color: "var(--text-muted)" }}>{r.rank}</span>,
    },
    { key: "name", label: "Customer", render: (r) => r.name },
    {
      key: "email",
      label: "Email",
      render: (r) => (
        <span className="block truncate max-w-[240px]" style={{ color: "var(--text-muted)" }}>
          {r.email}
        </span>
      ),
    },
    {
      key: "balance",
      label: "Balance",
      numeric: true,
      render: (r) => <span className="font-medium">{formatNaira(r.wallet_balance)}</span>,
    },
  ];

  const ranked: Array<WalletHolder & { rank: number }> = rows.map((r, i) => ({
    ...r,
    rank: page * 10 + i + 1,
  }));

  const filtered = search.trim() !== "";

  return (
    <Section
      title="Customer wallets"
      subtitle={
        available
          ? `${total} wallet${total === 1 ? "" : "s"} · ${formatNaira(sum)} total float`
          : "Wallet balances by customer"
      }
      icon={<Wallet className="w-5 h-5" />}
      actions={
        <input
          type="search"
          placeholder="Search name or email…"
          aria-label="Search wallets"
          value={search}
          onChange={(e) => set({ wallets_q: e.target.value })}
          className="adm-input w-full sm:w-56"
        />
      }
    >
      {!available ? (
        <PanelUnavailable label="Wallet balances aren’t connected yet." />
      ) : (
        <DataTable
          columns={columns}
          rows={ranked}
          rowKey={(r) => r.id}
          total={total}
          page={page}
          pageSize={10}
          onPage={(p) => set({ wallets_page: p === 0 ? null : p }, { resetPage: false })}
          loading={loading}
          filtered={filtered}
          emptyTitle="No wallets found"
          emptyHint="Wallets appear once customers top up."
          emptyAction={
            filtered ? (
              <button
                type="button"
                className="adm-btn adm-btn-secondary"
                onClick={() => set({ wallets_q: null })}
              >
                Clear search
              </button>
            ) : undefined
          }
        />
      )}
    </Section>
  );
}
