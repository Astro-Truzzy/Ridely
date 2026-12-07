import { useCallback, useEffect, useState } from "react";
import { ShieldCheck } from "lucide-react";
import {
  fetchPendingRiderVerifications,
  reviewRiderVerification,
} from "../../../Lib/admin";
import type { RiderVerificationApplication } from "../../../Lib/admin";
import Section from "../components/Section";
import DataTable, { type DataColumn } from "../components/DataTable";
import StatusPill from "../components/StatusPill";
import { PanelEmpty } from "../components/PanelState";
import { useAdminQuery } from "../lib/query";
import { formatDate } from "../format";

export type VerificationStatus = "pending" | "verified" | "rejected" | "all";

const PAGE_SIZE = 10;

const STATUS_OPTIONS: { id: VerificationStatus; label: string }[] = [
  { id: "pending", label: "Pending" },
  { id: "verified", label: "Approved" },
  { id: "rejected", label: "Rejected" },
  { id: "all", label: "All" },
];

interface CardProps {
  app: RiderVerificationApplication;
  canReview: boolean;
  busy: boolean;
  notes: string;
  onNotes: (v: string) => void;
  onReview: (riderId: string, action: "approve" | "reject") => void;
}

/** Review card for one application. Rendered below the table when a row opens. */
function ApplicationCard({ app, canReview, busy, notes, onNotes, onReview }: CardProps) {
  return (
    <div className="space-y-4 py-1">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <p className="font-medium" style={{ color: "var(--text)" }}>
            {app.full_name}
          </p>
          <p className="adm-dense" style={{ color: "var(--text-muted)" }}>
            {app.email}
            {app.phone ? ` · ${app.phone}` : ""}
          </p>
          <p className="adm-meta mt-1">
            {app.vehicle_type ?? "Vehicle n/a"}
            {app.plate_number ? ` · ${app.plate_number}` : ""}
            {" · "}
            Updated {formatDate(app.updated_at)}
          </p>
        </div>
        {canReview && app.account_verification_status === "pending" && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={() => onReview(app.id, "approve")}
              className="adm-btn adm-btn-secondary"
            >
              {busy ? "Working…" : "Approve"}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => onReview(app.id, "reject")}
              className="adm-btn adm-btn-danger-ghost"
            >
              Reject
            </button>
          </div>
        )}
      </div>
      {canReview && app.account_verification_status === "pending" && (
        <input
          type="text"
          placeholder="Reject notes (stored on the documents)…"
          value={notes}
          onChange={(e) => onNotes(e.target.value)}
          className="adm-input"
          aria-label={`Reject notes for ${app.full_name}`}
        />
      )}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {app.documents.length === 0 ? (
          <p className="adm-dense" style={{ color: "var(--text-muted)" }}>
            No documents uploaded
          </p>
        ) : (
          app.documents.map((doc) => (
            <div key={doc.id} className="adm-card p-3">
              <p className="adm-dense font-medium capitalize" style={{ color: "var(--text)" }}>
                {doc.document_type.replace(/_/g, " ")}
              </p>
              <p className="adm-meta truncate mt-0.5">{doc.file_name ?? doc.file_path}</p>
              {doc.signed_url ? (
                <a
                  href={doc.signed_url}
                  target="_blank"
                  rel="noreferrer"
                  className="adm-dense inline-block mt-2 hover:underline"
                  style={{ color: "var(--accent-hover)" }}
                >
                  View document
                </a>
              ) : (
                <p className="adm-meta mt-2">Preview unavailable</p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default function Verification({
  canReview,
  onCountChange,
  onAuthError,
}: {
  canReview: boolean;
  onCountChange?: (pending: number) => void;
  onAuthError: () => void;
}) {
  const { get, getInt, set } = useAdminQuery();
  const status = (get("verification_status") || "pending") as VerificationStatus;
  const search = get("verification_q");
  const page = getInt("verification_page", 0);
  const [debounced, setDebounced] = useState(search);
  const [applications, setApplications] = useState<RiderVerificationApplication[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [reviewingId, setReviewingId] = useState<string | null>(null);
  const [rejectNotes, setRejectNotes] = useState<Record<string, string>>({});
  const [expanded, setExpanded] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setDebounced(search), 300);
    return () => clearTimeout(t);
  }, [search]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchPendingRiderVerifications({
        status,
        search: debounced,
        limit: PAGE_SIZE,
        offset: page * PAGE_SIZE,
      });
      setApplications(res.applications);
      setTotal(res.total);
      if (status === "pending" && !debounced) onCountChange?.(res.total);
    } catch (err) {
      if (err instanceof Error && err.message === "Unauthorized") onAuthError();
      else setError(err instanceof Error ? err.message : "Failed to load applications");
    } finally {
      setLoading(false);
    }
  }, [status, debounced, page, onAuthError, onCountChange]);

  useEffect(() => {
    load();
  }, [load]);

  // A reviewed row leaves the pending list; drop it locally and refresh totals.
  const handleReview = async (riderId: string, action: "approve" | "reject") => {
    setReviewingId(riderId);
    setError("");
    try {
      await reviewRiderVerification({
        action,
        rider_id: riderId,
        admin_notes: action === "reject" ? rejectNotes[riderId] : undefined,
      });
      setExpanded((e) => (e === riderId ? null : e));
      setApplications((prev) => prev.filter((a) => a.id !== riderId));
      setTotal((t) => Math.max(t - 1, 0));
      load();
    } catch (err) {
      if (err instanceof Error && err.message === "Unauthorized") {
        onAuthError();
        return;
      }
      setError(err instanceof Error ? err.message : "Review failed");
    } finally {
      setReviewingId(null);
    }
  };

  const setStatus = (s: VerificationStatus) =>
    set({ verification_status: s === "pending" ? null : s });
  const filtered = search.trim() !== "" || status !== "pending";

  const columns: DataColumn<RiderVerificationApplication>[] = [
    {
      key: "rider",
      label: "Rider",
      render: (a) => (
        <span>
          <span className="block font-medium">{a.full_name}</span>
          <span className="adm-meta block truncate max-w-[220px]">{a.email}</span>
        </span>
      ),
    },
    {
      key: "vehicle",
      label: "Vehicle",
      render: (a) => (
        <span className="whitespace-nowrap" style={{ color: "var(--text-muted)" }}>
          {a.vehicle_type ?? "—"}
          {a.plate_number ? ` · ${a.plate_number}` : ""}
        </span>
      ),
    },
    { key: "status", label: "Status", render: (a) => <StatusPill status={a.account_verification_status} /> },
    {
      key: "updated",
      label: "Updated",
      render: (a) => (
        <span className="whitespace-nowrap adm-meta">{formatDate(a.updated_at)}</span>
      ),
    },
  ];

  return (
    <Section
      title="Rider verification"
      subtitle={`${total} application${total === 1 ? "" : "s"} · ${STATUS_OPTIONS.find((o) => o.id === status)?.label.toLowerCase()}`}
      icon={<ShieldCheck className="w-5 h-5" />}
      actions={
        <div className="flex gap-2">
          <input
            type="search"
            placeholder="Search name, email, phone…"
            aria-label="Search applications"
            value={search}
            onChange={(e) => set({ verification_q: e.target.value })}
            className="adm-input w-full sm:w-56"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as VerificationStatus)}
            aria-label="Filter by status"
            className="adm-input w-auto"
          >
            {STATUS_OPTIONS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      }
    >
      {error && (
        <p className="adm-dense mb-3" style={{ color: "var(--danger)" }}>
          {error}
        </p>
      )}
      {!canReview && total > 0 && (
        <p className="adm-meta mb-3">
          Read-only for your role. Reviews are limited to operations and super admin.
        </p>
      )}
      {total === 0 && !loading && !filtered ? (
        <PanelEmpty label="No pending rider applications" />
      ) : (
        <DataTable
          columns={columns}
          rows={applications}
          rowKey={(a) => a.id}
          total={total}
          page={page}
          pageSize={PAGE_SIZE}
          onPage={(p) => set({ verification_page: p === 0 ? null : p }, { resetPage: false })}
          loading={loading}
          filtered={filtered}
          emptyTitle="No applications found"
          emptyHint="Try widening the search or choosing another status."
          emptyAction={
            <button
              type="button"
              className="adm-btn adm-btn-secondary"
              onClick={() => set({ verification_q: null, verification_status: null })}
            >
              Clear filters
            </button>
          }
          selectedKey={expanded}
          onRowClick={(a) => setExpanded((e) => (e === a.id ? null : e))}
        />
      )}
      {(() => {
        const app = expanded ? applications.find((a) => a.id === expanded) : undefined;
        if (!app) return null;
        return (
          <div className="adm-card p-5 mt-4">
            <ApplicationCard
              app={app}
              canReview={canReview}
              busy={reviewingId === app.id}
              notes={rejectNotes[app.id] ?? ""}
              onNotes={(v) => setRejectNotes((prev) => ({ ...prev, [app.id]: v }))}
              onReview={handleReview}
            />
          </div>
        );
      })()}
    </Section>
  );
}
