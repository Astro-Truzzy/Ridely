import { useEffect, useState } from "react";
import { fetchDeliveryDetail, type DeliveryDetail } from "../../../Lib/admin";
import DetailDrawer, { DetailField, DetailSection } from "./DetailDrawer";
import StatusPill, { TagPill } from "./StatusPill";
import { PanelUnavailable } from "./PanelState";
import { formatDate, formatKobo, formatNaira } from "../format";

/**
 * Delivery drill-down. Read-only: it shows the record, both parties and the
 * ledger lines that point at it. There is no status control and no refund
 * action — a transition here would move money, and that rule is not decided.
 */
export default function DeliveryDrilldown({
  id,
  onClose,
  onAuthError,
}: {
  id: string | null;
  onClose: () => void;
  onAuthError: () => void;
}) {
  const [data, setData] = useState<DeliveryDetail | null>(null);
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
    fetchDeliveryDetail(id)
      .then((res) => {
        if (alive) setData(res);
      })
      .catch((err) => {
        if (!alive) return;
        if (err instanceof Error && err.message === "Unauthorized") {
          onAuthError();
          return;
        }
        setError(err instanceof Error ? err.message : "Failed to load delivery");
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [id, onAuthError]);

  const d = data?.delivery;
  const value = d?.total_cost ?? d?.amount_paid ?? null;

  return (
    <DetailDrawer
      open={Boolean(id)}
      title={d ? `${d.pickup_address ?? "—"} → ${d.dropoff_address ?? "—"}` : "Delivery"}
      subtitle={d ? formatDate(d.created_at) : undefined}
      onClose={onClose}
    >
      {loading && !d ? (
        <div className="space-y-3" aria-busy="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="adm-skeleton h-4" style={{ width: `${60 + ((i * 13) % 30)}%` }} />
          ))}
        </div>
      ) : error ? (
        <p className="adm-dense" style={{ color: "var(--danger)" }}>
          {error}
        </p>
      ) : d ? (
        <>
          <DetailSection title="Trip">
            <div className="grid grid-cols-2 gap-3">
              <DetailField label="Status" value={<StatusPill status={d.status} />} />
              <DetailField label="Parcel size" value={d.parcel_size ?? "—"} />
              <DetailField
                label="Distance"
                value={d.distance == null ? "—" : `${Number(d.distance).toFixed(1)} km`}
                numeric
              />
              <DetailField
                label="Amount paid"
                value={d.amount_paid == null ? "—" : formatNaira(Number(d.amount_paid))}
                numeric
              />
              <DetailField label="Created" value={formatDate(d.created_at)} />
              <DetailField
                label="Completed"
                value={d.completed_at ? formatDate(d.completed_at) : "—"}
              />
            </div>
          </DetailSection>

          <DetailSection
            title="Money"
            meta="major units (naira)"
          >
            <div className="adm-panel p-3 space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="adm-label">Trip value</span>
                <span className="adm-dense tabular-nums font-medium">
                  {value == null ? "—" : formatNaira(Number(value))}
                </span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="adm-label">Payment method</span>
                <span className="adm-dense">{d.payment_method ?? "—"}</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="adm-label">Payment status</span>
                <span className="adm-dense">{d.payment_status ?? "—"}</span>
              </div>
            </div>
            <p className="adm-meta mt-2">
              Read-only. Status transitions and refunds move money and are not
              available in this console.
            </p>
          </DetailSection>

          <DetailSection title="Customer">
            {data?.customer ? (
              <div className="grid grid-cols-2 gap-3">
                <DetailField label="Name" value={data.customer.full_name ?? "—"} />
                <DetailField label="Phone" value={data.customer.phone ?? "—"} />
                <DetailField label="Email" value={data.customer.email ?? "—"} />
                <DetailField
                  label="Joined"
                  value={data.customer.created_at ? formatDate(data.customer.created_at) : "—"}
                />
              </div>
            ) : (
              <p className="adm-meta">No customer profile is linked to this trip.</p>
            )}
          </DetailSection>

          <DetailSection title="Rider">
            {data?.rider ? (
              <div className="grid grid-cols-2 gap-3">
                <DetailField label="Name" value={data.rider.full_name ?? "—"} />
                <DetailField label="Phone" value={data.rider.phone ?? "—"} />
                <DetailField label="Vehicle" value={data.rider.vehicle_type ?? "—"} />
                <DetailField label="Plate" value={data.rider.plate_number ?? "—"} />
                <DetailField
                  label="Verification"
                  value={
                    data.rider.account_verification_status ? (
                      <StatusPill status={data.rider.account_verification_status} />
                    ) : (
                      "—"
                    )
                  }
                />
                <DetailField label="Email" value={data.rider.email ?? "—"} />
              </div>
            ) : (
              <p className="adm-meta">No rider is assigned to this trip yet.</p>
            )}
          </DetailSection>

          <DetailSection
            title="Ledger trail"
            meta={`${data?.ledger.length ?? 0} ${data?.ledger.length === 1 ? "entry" : "entries"}`}
          >
            {!data?.ledgerAvailable ? (
              <PanelUnavailable label="Ledger entries aren’t connected yet." />
            ) : !data?.ledger.length ? (
              <p className="adm-meta">
                No money has moved for this trip yet. Ledger rows are append-only
                and appear here as they are written.
              </p>
            ) : (
              <ul className="divide-y" style={{ borderColor: "var(--border)" }}>
                {data.ledger.map((e) => (
                  <li key={e.id} className="flex items-center justify-between gap-3 py-2">
                    <span className="min-w-0">
                      <TagPill label={e.type} />
                      {e.note && <span className="adm-meta block truncate">{e.note}</span>}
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
