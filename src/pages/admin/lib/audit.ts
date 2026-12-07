import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { AdminRole } from "../session";

export interface AuditRow {
  id: string;
  actor_role: string;
  action: string;
  entity: string;
  entity_id: string | null;
  before_data: unknown;
  after_data: unknown;
  reason: string | null;
  ip: string | null;
  created_at: string;
}

const TOKEN_KEY = "ridely_admin_token";

function authHeaders(): HeadersInit {
  const token = sessionStorage.getItem(TOKEN_KEY);
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

/**
 * Audit-log list (server-paginated). Refetches when the query key changes.
 * Returns 403 for ops/finance by design — those roles never see this list
 * (the sidebar hides it; the server enforces it).
 */
export function useAuditList(params: {
  search: string;
  entity: string;
  page: number;
  pageSize: number;
  onAuthError: () => void;
}) {
  const { search, entity, page, pageSize, onAuthError } = params;
  const onAuthErrorRef = useRef(onAuthError);
  onAuthErrorRef.current = onAuthError;
  const [rows, setRows] = useState<AuditRow[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    const q = new URLSearchParams();
    if (search) q.set("search", search);
    if (entity) q.set("entity", entity);
    q.set("limit", String(pageSize));
    q.set("offset", String(page * pageSize));
    fetch(`/api/admin/audit?${q.toString()}`, { headers: authHeaders() })
      .then(async (r) => {
        if (r.status === 401) throw new Error("Unauthorized");
        if (r.status === 403) {
          if (!cancelled) {
            setForbidden(true);
            setRows([]);
            setTotal(0);
          }
          return;
        }
        if (!r.ok) throw new Error(`Request failed (HTTP ${r.status})`);
        const body = (await r.json()) as { rows: AuditRow[]; total: number };
        if (!cancelled) {
          setForbidden(false);
          setRows(body.rows ?? []);
          setTotal(body.total ?? 0);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (err instanceof Error && err.message === "Unauthorized") {
          onAuthErrorRef.current();
          return;
        }
        setError(err instanceof Error ? err.message : "Failed to load audit log");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [search, entity, page, pageSize]);

  return { rows, total, loading, forbidden, error };
}

export function useAdminRole(): AdminRole | null {
  const navigate = useNavigate();
  return useMemo(() => {
    const token = sessionStorage.getItem(TOKEN_KEY);
    if (!token) {
      navigate("/admin/login", { replace: true });
      return null;
    }
    const r = sessionStorage.getItem("ridely_admin_role");
    return r === "super_admin" || r === "ops" || r === "finance" ? r : "super_admin";
  }, [navigate]);
}
