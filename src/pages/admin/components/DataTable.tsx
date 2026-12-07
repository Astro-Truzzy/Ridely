import type { ReactNode } from "react";
import "../admin-tokens.css";

export interface DataColumn<T> {
  key: string;
  label: string;
  numeric?: boolean;
  sortable?: boolean;
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: DataColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  total: number;
  page: number;
  pageSize: number;
  onPage: (page: number) => void;
  sortKey?: string;
  sortDir?: "asc" | "desc";
  onSort?: (key: string) => void;
  loading: boolean;
  /** True when filters are active — drives "no results" vs "no data" copy. */
  filtered: boolean;
  emptyTitle: string;
  emptyHint: string;
  emptyAction?: ReactNode;
  selectedKey?: string | null;
  onRowClick?: (row: T) => void;
  /** Second line under the first column's cell — a short, muted summary. */
  rowHint?: (row: T) => ReactNode;
}

function SkeletonRows({ cols, count = 5 }: { cols: number; count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, r) => (
        <tr key={r} aria-hidden="true">
          {Array.from({ length: cols }).map((_, c) => (
            <td key={c}>
              <div className="adm-skeleton h-3.5" style={{ width: `${52 + ((r * 37 + c * 23) % 40)}%` }} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

/**
 * The one shared table every admin module reuses. Server pagination, sorting
 * and filtering are owned by the caller (see lib/query.ts); this component
 * only renders state: loading skeleton at final dimensions, filtered-empty
 * vs true-empty, error-free rows, and keyboard-operable selection.
 */
export default function DataTable<T>(props: DataTableProps<T>) {
  const {
    columns, rows, rowKey, total, page, pageSize, onPage,
    sortKey, sortDir, onSort, loading, filtered,
    emptyTitle, emptyHint, emptyAction, selectedKey, onRowClick, rowHint,
  } = props;
  const maxPage = Math.max(Math.ceil(total / pageSize) - 1, 0);

  return (
    <div>
      <div className="adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr>
              {columns.map((c) => (
                <th
                  key={c.key}
                  scope="col"
                  className={c.numeric ? "adm-num" : ""}
                  aria-sort={sortKey === c.key ? (sortDir === "asc" ? "ascending" : "descending") : undefined}
                >
                  {c.sortable && onSort ? (
                    <button
                      type="button"
                      onClick={() => onSort(c.key)}
                      className="inline-flex items-center gap-1 uppercase tracking-[0.06em] hover:text-[var(--text-muted)]"
                    >
                      {c.label}
                      <span className="adm-sort" aria-hidden="true">
                        {sortKey === c.key ? (sortDir === "asc" ? "▲" : "▾") : "▾"}
                      </span>
                    </button>
                  ) : (
                    c.label
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <SkeletonRows cols={columns.length} />
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} style={{ height: "auto", padding: "32px 16px", textAlign: "center" }}>
                  <p className="adm-dense" style={{ color: "var(--text)" }}>
                    {filtered ? "No results for these filters" : emptyTitle}
                  </p>
                  <p className="adm-meta mt-1">{filtered ? "Try widening the search or clearing a filter." : emptyHint}</p>
                  {emptyAction && <div className="mt-3 flex justify-center">{emptyAction}</div>}
                </td>
              </tr>
            ) : (
              rows.map((row) => {
                const key = rowKey(row);
                const selected = selectedKey === key;
                return (
                  <tr
                    key={key}
                    className={selected ? "adm-selected" : ""}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    onKeyDown={onRowClick ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onRowClick(row); } } : undefined}
                    tabIndex={onRowClick ? 0 : undefined}
                    style={onRowClick ? { cursor: "pointer" } : undefined}
                    aria-selected={selected || undefined}
                  >
                    {columns.map((c, ci) => (
                      <td key={c.key} className={c.numeric ? "adm-num" : ""}>
                        {c.render(row)}
                        {ci === 0 && rowHint && (
                          <span className="adm-meta block truncate max-w-[320px]">{rowHint(row)}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      {maxPage > 0 && (
        <div className="flex items-center justify-between mt-3">
          <button type="button" disabled={page === 0} onClick={() => onPage(Math.max(page - 1, 0))}
            className="adm-btn adm-btn-secondary" aria-label="Previous page">
            Previous
          </button>
          <span className="adm-meta" aria-live="polite">Page {page + 1} of {maxPage + 1}</span>
          <button type="button" disabled={page >= maxPage} onClick={() => onPage(Math.min(page + 1, maxPage))}
            className="adm-btn adm-btn-secondary" aria-label="Next page">
            Next
          </button>
        </div>
      )}
    </div>
  );
}
