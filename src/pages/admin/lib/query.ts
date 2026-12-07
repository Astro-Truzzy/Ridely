import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

/**
 * URL as state. Filters, sort, page and tab live in query params so every
 * admin view is bookmarkable and shareable. Changing a filter resets the page.
 */
export function useAdminQuery() {
  const [params, setParams] = useSearchParams();

  const get = useCallback(
    (key: string, fallback = "") => params.get(key) ?? fallback,
    [params],
  );

  const getInt = useCallback(
    (key: string, fallback: number) => {
      const raw = params.get(key);
      const n = raw == null ? NaN : parseInt(raw, 10);
      return Number.isFinite(n) && n >= 0 ? n : fallback;
    },
    [params],
  );

  const set = useCallback(
    (patch: Record<string, string | number | null | undefined>, opts?: { resetPage?: boolean }) => {
      const next = new URLSearchParams(params);
      for (const [k, v] of Object.entries(patch)) {
        if (v == null || v === "") next.delete(k);
        else next.set(k, String(v));
      }
      // Reset pagination on filter change. Page keys are namespaced per
      // section (users_page, audit_page, …), so clear them all — never the tab.
      if (opts?.resetPage !== false) {
        for (const k of [...next.keys()]) {
          if (k === "page" || k.endsWith("_page")) next.delete(k);
        }
      }
      setParams(next, { replace: true });
    },
    [params, setParams],
  );

  const setPage = useCallback(
    (page: number) => {
      const next = new URLSearchParams(params);
      if (page <= 0) next.delete("page");
      else next.set("page", String(page));
      setParams(next, { replace: true });
    },
    [params, setParams],
  );

  return { get, getInt, set, setPage, params };
}
