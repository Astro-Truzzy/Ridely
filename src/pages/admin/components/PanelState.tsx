import { Database } from "lucide-react";

/**
 * Shown when a metric RPC hasn't been applied yet (graceful degradation).
 * Directs the operator to run supabase/admin-dashboard-setup.sql.
 */
export function PanelUnavailable({ label }: { label?: string }) {
  return (
    <div className="adm-panel px-4 py-8 text-center">
      <Database className="w-6 h-6 mx-auto mb-2" style={{ color: "var(--text-subtle)", opacity: 0.5 }} />
      <p className="adm-dense" style={{ color: "var(--text-muted)" }}>
        {label ?? "This panel isn’t connected yet."}
      </p>
      <p className="adm-meta mt-1">
        Run{" "}
        <code className="adm-mono" style={{ color: "var(--accent-hover)" }}>
          supabase/admin-dashboard-setup.sql
        </code>{" "}
        in your app’s Supabase project to enable it.
      </p>
    </div>
  );
}

export function PanelEmpty({ label }: { label: string }) {
  return (
    <div className="adm-panel px-4 py-8 text-center adm-dense" style={{ color: "var(--text-muted)" }}>
      {label}
    </div>
  );
}
