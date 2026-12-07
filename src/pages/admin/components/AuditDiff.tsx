import { TagPill } from "./StatusPill";
import "../admin-tokens.css";

const CHANGED = "var(--warning, #b45309)";
const ADDED = "var(--success)";
const REMOVED = "var(--danger)";

function fmt(value: unknown): string {
  if (value == null) return "—";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

/** Top-level scalar keys of a jsonb before/after blob, order-stable. */
function entries(raw: unknown): [string, unknown][] {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return [];
  return Object.entries(raw as Record<string, unknown>).sort(([a], [b]) =>
    a.localeCompare(b),
  );
}

/**
 * Read-only before/after view for one audit row. Shows only keys whose value
 * actually changed, each tagged with what it went from and to. Raw blobs
 * that aren't key/value objects (rare writes) are shown as JSON.
 */
export default function AuditDiff({
  before,
  after,
}: {
  before: unknown;
  after: unknown;
}) {
  const b = entries(before);
  const a = entries(after);
  if (b.length === 0 && a.length === 0) {
    return (
      <p className="adm-meta">
        This action recorded no field-level change.
        {(before != null || after != null) && (
          <>
            {" "}
            Raw: <span className="adm-mono">{fmt(before)}</span> →{" "}
            <span className="adm-mono">{fmt(after)}</span>
          </>
        )}
      </p>
    );
  }

  const keys = [...new Set([...b.map(([k]) => k), ...a.map(([k]) => k)])];
  const bMap = new Map(b);
  const aMap = new Map(a);

  return (
    <ul className="space-y-1.5">
      {keys.map((k) => {
        const from = bMap.get(k);
        const to = aMap.get(k);
        const same = JSON.stringify(from) === JSON.stringify(to);
        const mode = !bMap.has(k) ? "add" : !aMap.has(k) ? "remove" : "change";
        return (
          <li key={k} className="adm-panel px-3 py-2">
            <p className="adm-label mb-1">{k.replace(/_/g, " ")}</p>
            <p className="adm-dense flex flex-wrap items-center gap-2">
              {mode !== "add" && (
                <span style={{ color: REMOVED }} className={same ? "" : "line-through"}>
                  {fmt(from)}
                </span>
              )}
              {mode !== "remove" && (
                <span style={{ color: mode === "change" ? CHANGED : ADDED }}>
                  {fmt(to)}
                </span>
              )}
            </p>
          </li>
        );
      })}
      <li className="pt-1">
        <TagPill label={`${keys.length} ${keys.length === 1 ? "field" : "fields"}`} />
      </li>
    </ul>
  );
}
