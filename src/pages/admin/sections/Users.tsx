import { useCallback, useEffect, useState } from "react";
import { Users as UsersIcon, Wallet, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import {
  fetchAppUsers,
  fetchWaitlistSignups,
  deleteAppUser,
  type AppUser,
  type AppMetrics,
  type WaitlistSignup,
  type DetailRole,
} from "../../../Lib/admin";
import StatCard from "../components/StatCard";
import Section from "../components/Section";
import DataTable, { type DataColumn } from "../components/DataTable";
import ConfirmDialog from "../components/ConfirmDialog";
import UserDrilldown from "../components/UserDrilldown";
import { PanelUnavailable } from "../components/PanelState";
import { useAdminQuery } from "../lib/query";
import { canWrite, type AdminRole } from "../session";
import { formatDate, formatNaira } from "../format";

const PAGE_SIZE = 25;

function RolePill({ role }: { role: string }) {
  return (
    <span
      className={`adm-pill ${role === "rider" ? "adm-pill-info" : "adm-pill-neutral"}`}
    >
      <i />
      {role}
    </span>
  );
}

export default function Users({
  metrics,
  role,
  onAuthError,
}: {
  metrics: AppMetrics | null;
  role: AdminRole | null;
  onAuthError: () => void;
}) {
  const overview = metrics?.overview;
  const { get, getInt, set } = useAdminQuery();
  const search = get("q");
  const roleFilter = get("role");
  const page = getInt("page", 0);
  const detailParam = get("user_detail");
  const detailId = detailParam.includes(":") ? detailParam.split(":")[1] : null;
  const detailRole: DetailRole = detailParam.startsWith("rider:") ? "rider" : "customer";
  const wSearch = get("wq");
  const wRole = get("wrole");
  const wPage = getInt("wpage", 0);
  const [debounced, setDebounced] = useState(search);
  const [users, setUsers] = useState<AppUser[]>([]);
  const [total, setTotal] = useState(0);
  const [available, setAvailable] = useState(true);
  const [loading, setLoading] = useState(true);
  const [signups, setSignups] = useState<WaitlistSignup[]>([]);
  const [waitlistTotal, setWaitlistTotal] = useState(0);
  const [waitlistLoading, setWaitlistLoading] = useState(true);
  const [wDebounced, setWDebounced] = useState(wSearch);
  const [pendingDelete, setPendingDelete] = useState<AppUser | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [purgeLedger, setPurgeLedger] = useState(false);
  const [purgeConfirm, setPurgeConfirm] = useState("");

  const canDelete = canWrite(role, "users");

  useEffect(() => {
    const t = setTimeout(() => setDebounced(search), 300);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    const t = setTimeout(() => setWDebounced(wSearch), 300);
    return () => clearTimeout(t);
  }, [wSearch]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchAppUsers({
        role: roleFilter === "customer" || roleFilter === "rider" ? roleFilter : undefined,
        search: debounced,
        limit: PAGE_SIZE,
        offset: page * PAGE_SIZE,
      });
      setUsers(res.rows);
      setTotal(res.total);
      setAvailable(res.available);
    } catch (err) {
      if (err instanceof Error && err.message === "Unauthorized") onAuthError();
    } finally {
      setLoading(false);
    }
  }, [roleFilter, debounced, page, onAuthError]);

  useEffect(() => {
    load();
  }, [load]);

  const loadWaitlist = useCallback(async () => {
    setWaitlistLoading(true);
    try {
      const res = await fetchWaitlistSignups({
        role: wRole === "customer" || wRole === "rider" ? wRole : undefined,
        search: wDebounced,
        limit: PAGE_SIZE,
        offset: wPage * PAGE_SIZE,
      });
      setSignups(res.signups);
      setWaitlistTotal(res.total);
    } catch (err) {
      if (err instanceof Error && err.message === "Unauthorized") onAuthError();
    } finally {
      setWaitlistLoading(false);
    }
  }, [wRole, wDebounced, wPage, onAuthError]);

  useEffect(() => {
    loadWaitlist();
  }, [loadWaitlist]);

  const openDelete = useCallback((u: AppUser) => {
    setPendingDelete(u);
    setPurgeLedger(false);
    setPurgeConfirm("");
  }, []);

  const confirmDelete = useCallback(async () => {
    if (!pendingDelete) return;
    setDeleting(true);
    try {
      const res = await deleteAppUser({
        id: pendingDelete.id,
        role: pendingDelete.role,
        purgeLedger,
      });
      toast.success(
        `${pendingDelete.name || "Account"} deleted${
          purgeLedger ? " (incl. ledger history)" : ""
        }${res.authRemoved ? "" : " (login could not be removed)"}`,
      );
      setPendingDelete(null);
      setPurgeLedger(false);
      setPurgeConfirm("");
      // Drop the row locally, then refresh totals in the background.
      setUsers((prev) => prev.filter((u) => u.id !== pendingDelete.id));
      setTotal((t) => Math.max(t - 1, 0));
      load();
    } catch (err) {
      if (err instanceof Error && err.message === "Unauthorized") {
        onAuthError();
        return;
      }
      toast.error(err instanceof Error ? err.message : "Failed to delete");
    } finally {
      setDeleting(false);
    }
  }, [pendingDelete, purgeLedger, load, onAuthError]);

  const columns: DataColumn<AppUser>[] = [
    { key: "name", label: "Name", render: (u) => u.name },
    {
      key: "contact",
      label: "Contact",
      render: (u) => (
        <span>
          <span className="block truncate max-w-[220px]">{u.email}</span>
          {u.phone && <span className="adm-meta block">{u.phone}</span>}
        </span>
      ),
    },
    { key: "role", label: "Role", render: (u) => <RolePill role={u.role} /> },
    {
      key: "wallet",
      label: "Wallet",
      numeric: true,
      render: (u) => (u.role === "customer" ? formatNaira(u.wallet_balance) : "—"),
    },
    {
      key: "joined",
      label: "Joined",
      render: (u) => (
        <span className="whitespace-nowrap" style={{ color: "var(--text-muted)" }}>
          {u.created_at ? formatDate(u.created_at) : "—"}
        </span>
      ),
    },
    ...(canDelete
      ? [
          {
            key: "actions",
            label: "Actions",
            numeric: true,
            render: (u: AppUser) => (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  openDelete(u);
                }}
                title={`Delete ${u.name}`}
                aria-label={`Delete ${u.name}`}
                className="adm-btn adm-btn-danger-ghost !h-8 !px-2"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            ),
          } as DataColumn<AppUser>,
        ]
      : []),
  ];

  const filtered = search.trim() !== "" || roleFilter !== "";

  const waitlistColumns: DataColumn<WaitlistSignup>[] = [
    { key: "name", label: "Name", render: (s) => s.name },
    {
      key: "email",
      label: "Email",
      render: (s) => (
        <span className="block truncate max-w-[220px]" style={{ color: "var(--text-muted)" }}>
          {s.email}
        </span>
      ),
    },
    { key: "role", label: "Role", render: (s) => <RolePill role={s.role} /> },
    {
      key: "city",
      label: "City",
      render: (s) => <span style={{ color: "var(--text-muted)" }}>{s.city}</span>,
    },
    {
      key: "joined",
      label: "Joined",
      render: (s) => (
        <span className="whitespace-nowrap" style={{ color: "var(--text-muted)" }}>
          {formatDate(s.created_at)}
        </span>
      ),
    },
  ];

  const waitlistFiltered = wSearch.trim() !== "" || wRole !== "";

  return (
    <div className="space-y-8">
      <Section
        title="Users"
        subtitle="Everyone on the Ridely platform"
        icon={<UsersIcon className="w-5 h-5" />}
      >
        {overview?.available ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total users" value={overview.data.users.total} />
            <StatCard label="Customers" value={overview.data.users.customers} />
            <StatCard label="Riders" value={overview.data.users.riders} />
            <StatCard
              label="Wallet float"
              value={overview.data.revenue.walletFloat}
              format="naira"
              icon={<Wallet className="w-6 h-6" />}
            />
          </div>
        ) : (
          <PanelUnavailable label="User metrics aren’t connected yet." />
        )}
      </Section>

      {/* App users table — the shared DataTable, URL-driven */}
      <Section
        title="App accounts"
        subtitle={`${total} account${total === 1 ? "" : "s"} with wallet balances`}
        actions={
          <div className="flex gap-2">
            <input
              type="search"
              placeholder="Search name, email, phone…"
              aria-label="Search accounts"
              value={search}
              onChange={(e) => set({ q: e.target.value })}
              className="adm-input w-full sm:w-56"
            />
            <select
              value={roleFilter}
              onChange={(e) => set({ role: e.target.value })}
              aria-label="Filter by role"
              className="adm-input w-auto"
            >
              <option value="">All roles</option>
              <option value="customer">Customers</option>
              <option value="rider">Riders</option>
            </select>
          </div>
        }
      >
        {!available ? (
          <PanelUnavailable label="App accounts aren’t connected yet." />
        ) : (
          <DataTable
            columns={columns}
            rows={users}
            rowKey={(u) => `${u.role}-${u.id}`}
            total={total}
            page={page}
            pageSize={PAGE_SIZE}
            onPage={(p) => set({ page: p === 0 ? null : p }, { resetPage: false })}
            selectedKey={detailId ? `${detailRole}-${detailId}` : null}
            onRowClick={(u) =>
              set({ user_detail: `${u.role}:${u.id}` }, { resetPage: false })
            }
            loading={loading}
            filtered={filtered}
            emptyTitle="No app accounts yet"
            emptyHint="Accounts appear here once customers and riders sign up."
            emptyAction={
              filtered ? (
                <button
                  type="button"
                  className="adm-btn adm-btn-secondary"
                  onClick={() => set({ q: null, role: null })}
                >
                  Clear filters
                </button>
              ) : undefined
            }
          />
        )}
      </Section>

      <UserDrilldown
        id={detailId}
        role={detailRole}
        onClose={() => set({ user_detail: null }, { resetPage: false })}
        onAuthError={onAuthError}
      />

      {/* Waitlist signups (pre-launch) — shared DataTable, URL-driven */}
      <Section
        title="Waitlist signups"
        subtitle={`${waitlistTotal} signup${waitlistTotal === 1 ? "" : "s"} · marketing-site waitlist`}
        actions={
          <div className="flex gap-2">
            <input
              type="search"
              placeholder="Search name, email, city…"
              aria-label="Search waitlist"
              value={wSearch}
              onChange={(e) => set({ wq: e.target.value })}
              className="adm-input w-full sm:w-56"
            />
            <select
              value={wRole}
              onChange={(e) => set({ wrole: e.target.value })}
              aria-label="Filter waitlist by role"
              className="adm-input w-auto"
            >
              <option value="">All roles</option>
              <option value="customer">Customers</option>
              <option value="rider">Riders</option>
            </select>
          </div>
        }
      >
        <DataTable
          columns={waitlistColumns}
          rows={signups}
          rowKey={(s) => s.id}
          total={waitlistTotal}
          page={wPage}
          pageSize={PAGE_SIZE}
          onPage={(p) => set({ wpage: p === 0 ? null : p }, { resetPage: false })}
          loading={waitlistLoading}
          filtered={waitlistFiltered}
          emptyTitle="No signups yet"
          emptyHint="Waitlist signups from the marketing site appear here."
          emptyAction={
            waitlistFiltered ? (
              <button
                type="button"
                className="adm-btn adm-btn-secondary"
                onClick={() => set({ wq: null, wrole: null })}
              >
                Clear filters
              </button>
            ) : undefined
          }
        />
      </Section>

      <ConfirmDialog
        open={pendingDelete !== null}
        title={`Delete ${pendingDelete?.role ?? "user"}?`}
        message={
          <>
            <span style={{ color: "var(--text)" }}>{pendingDelete?.name}</span>
            {pendingDelete?.email ? ` (${pendingDelete.email})` : ""} will be
            permanently removed — profile
            {pendingDelete?.role === "customer" ? ", wallet" : ""} and login
            access. Money history (ledger) is kept unless you opt in below;
            without the opt-in the delete is refused while ledger rows exist.
            This cannot be undone.
          </>
        }
        loading={deleting}
        purgeOption={{
          label:
            "Also delete ledger history. Destroys this account's money trail permanently. Type PURGE below to arm, then tick this box.",
          checked: purgeLedger,
          onChange: setPurgeLedger,
          purgeConfirmText: {
            expected: "PURGE",
            value: purgeConfirm,
            onChange: setPurgeConfirm,
          },
        }}
        onConfirm={confirmDelete}
        onCancel={() => {
          setPendingDelete(null);
          setPurgeLedger(false);
          setPurgeConfirm("");
        }}
      />
    </div>
  );
}
