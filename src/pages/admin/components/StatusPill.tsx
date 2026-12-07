import "../admin-tokens.css";

const TONE: Record<string, string> = {
  // settled
  delivered: "success",
  completed: "success",
  verified: "success",
  approved: "success",
  // stopped
  cancelled: "danger",
  canceled: "danger",
  rejected: "danger",
  failed: "danger",
  // in motion
  accepted: "info",
  picked_up: "info",
  in_transit: "info",
};

const tone = (status: string) => TONE[status.toLowerCase()] ?? "warning";

/**
 * The one status pill every module reuses. Colour encodes the bucket, not a
 * value: success = settled, danger = stopped, info = in motion, warning =
 * waiting on a human. Unknown enums fall through to warning, never to a
 * wrong colour. The label is the raw value, underscores un-cased.
 */
export default function StatusPill({ status }: { status: string }) {
  return (
    <span className={`adm-pill adm-pill-${tone(status)}`}>
      <i />
      {status.replace(/_/g, " ")}
    </span>
  );
}

/** Neutral pill for values that aren't statuses (actor roles, ledger types). */
export function TagPill({ label }: { label: string }) {
  return (
    <span className="adm-pill adm-pill-neutral">
      <i />
      {label}
    </span>
  );
}
