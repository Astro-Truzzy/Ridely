import { useEffect, useState } from "react";
import { fetchUserDetail, type DetailRole, type UserDetail } from "../../../Lib/admin";
import DetailDrawer, { DetailField, DetailSection } from "./DetailDrawer";
import StatusPill, { TagPill } from "./StatusPill";
import { PanelUnavailable } from "./PanelState";
import { formatDate, formatKobo, formatNaira } from "../format";

/**
 * Account drill-down: profile, wallet balance, the ten most recent trips and
 * the ledger rows attached to them.
 *
 * Read-only. A wallet balance is never written by a screen — money moves by
 * appending a ledger entry — so there is no edit control here by design.
 */
export default function UserDrilldown({
  id,
  role,
  onClose,
  onAuthError,
}: {
  id: string | null;
  role: DetailRole;
  onClose: () => void;
  onAuthError: () => void;
}) {
  const [data, setData] = useState<UserDetail | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) {
      setData(null);
      setError("");
      return;
    }
    let alive = true;
    setLoading(true);
    setError("");
    fetchUserDetail(id, role)
      .then((res) => {
        if (alive) setData(res);
      })
      .catch((err) => {
        if (!alive) return;
        if (err instanceof Error && err.message === "Unauthorized") {
          onAuthError();
          return;
        }
        setError(err instanceof Error ? err.message : "Failed to load account");
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [id, role, onAuthError]);

  const p = data?.profile;

  return (
    <DetailDrawer
      open={Boolean(id)}
      title={p?.full_name || (role === "rider" ? "Rider" : "Customer")}
      subtitle={p?.email ?? undefined}
      onClose={onClose}
    >
      {loading && !p ? (
        <div className="space-y-3" aria-busy="true">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="adm-skeleton h-4" style={{ width: `${55 + ((i * 17) % 35)}%` }} />
          ))}
        </div>
      ) : error ? (
        <p className="adm-dense" style={{ color: "var(--danger)" }}>
          {error}
        </p>
      ) : p ? (
        <>
          <DetailSection title="Profile">
            <div className="grid grid-cols-2 gap-3">
              <DetailField label="Name" value={p.full_name ?? "—"} />
              <DetailField label="Role" value={role} />
              <DetailField label="Phone" value={p.phone ?? "—"} />
              <DetailField label="Email" value={p.email ?? "—"} />
              {role === "rider" && (
                <>
                  <DetailField label="Vehicle" value={p.vehicle_type ?? "—"} />
                  <DetailField label="Plate" value={p.plate_number ?? "—"} />
                  <DetailField
                    label="Verification"
                    value={
                      p.account_verification_status ? (
                        <StatusPill status={p.account_verification_status} />
                      ) : (
                        "—"
                      )
                    }
                  />
                </>
              )}
              <DetailField
                label="Joined"
                value={p.created_at ? formatDate(p.created_at) : "—"}
              />
            </div>
          </DetailSection>

          <DetailSection title="Wallet">
            {!data?.walletAvailable ? (
              <PanelUnavailable label="Wallet balances aren’t connected yet." />
            ) : data.wallet ? (
              <>
                <div className="adm-panel p-3 flex items-baseline justify-between">
                  <span className="adm-label">Balance</span>
                  <span className="adm-hero-number tabular-nums">
                    {formatNaira(data.wallet.balance)}
                  </span>
                </div>
                <p className="adm-meta mt-2">
                  {data.wallet.updated_at
                    ? `Last updated ${formatDate(data.wallet.updated_at)}. `
                    : ""}
                  Balances change only by appending a ledger entry — this console
                  never writes one.
                </p>
              </>
            ) : (
              <p className="adm-meta">No wallet row exists for this account.</p>
            )}
          </DetailSection>

          <DetailSection
            title="Recent deliveries"
            meta={`last ${data?.deliveries.length ?? 0}`}
          >
            {!data?.deliveries.length ? (
              <p className="adm-meta">No deliveries recorded for this account yet.</p>
            ) : (
              <ul className="divide-y" style={{ borderColor: "var(--border)" }}>
                {data.deliveries.map((d) => (
                  <li key={d.id} className="py-2">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="adm-dense truncate">
                        {d.pickup_address ?? "—"} → {d.dropoff_address ?? "—"}
                      </span>
                      <span className="adm-dense tabular-nums shrink-0">
                        {d.total_cost == null && d.amount_paid == null
                          ? "—"
                          : formatNaira(Number(d.total_cost ?? d.amount_paid))}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <StatusPill status={d.status} />
                      <span className="adm-meta">{formatDate(d.created_at)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </DetailSection>

          <DetailSection title="Ledger trail" meta="recent deliveries only">
            {!data?.ledgerAvailable ? (
              <PanelUnavailable label="Ledger entries aren’t connected yet." />
            ) : !data?.ledger.length ? (
              <p className="adm-meta">
                No ledger entries reference these deliveries. The ledger has no
                account foreign key, so the trail is reached through trips.
              </p>
            ) : (
              <ul className="divide-y" style={{ borderColor: "var(--border)" }}>
                {data.ledger.map((e) => (
                  <li key={e.id} className="flex items-center justify-between gap-3 py-2">
                    <span className="min-w-0">
                      <TagPill label={e.type} />
                      <span className="adm-meta block adm-mono truncate">
                        {e.delivery_id?.slice(0, 8) ?? "—"}
                      </span>
                      <span className="adm-meta block">{formatDate(e.created_at)}</span>
                    </span>
                    <span className="adm-dense tabular-nums shrink-0">
                      {formatKobo(Number(e.amount_kobo))}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </DetailSection>
        </>
      ) : null}
    </DetailDrawer>
  );
}
