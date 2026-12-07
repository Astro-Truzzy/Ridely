import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import "../admin-tokens.css";

/**
 * Shared right-side drill-down panel. One drawer for every module so detail
 * views behave identically: backdrop click and Escape close it, focus moves
 * in on open and returns to the trigger on close, and the body never scrolls
 * behind it. The open record lives in the URL (see onClose), so a drawer is
 * bookmarkable and survives refresh.
 */
export default function DetailDrawer({
  open,
  title,
  subtitle,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    restoreRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      // Keep Tab inside the panel while it is open.
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      restoreRef.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0"
        style={{ background: "rgba(11, 13, 18, 0.45)" }}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative h-full w-full sm:max-w-[560px] overflow-y-auto adm-scope"
        style={{
          background: "var(--surface)",
          borderLeft: "1px solid var(--border)",
          boxShadow: "var(--shadow-lg, -8px 0 24px rgba(0,0,0,0.12))",
        }}
      >
        <div
          className="sticky top-0 z-10 flex items-start justify-between gap-3 px-5 py-4"
          style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)" }}
        >
          <div className="min-w-0">
            <h2 className="adm-section-heading truncate">{title}</h2>
            {subtitle && <p className="adm-meta mt-0.5 truncate">{subtitle}</p>}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="adm-btn adm-btn-secondary !h-8 !px-2 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="px-5 py-4 space-y-5">{children}</div>
      </div>
    </div>
  );
}

/** Small key/value block used by the drill-downs. */
export function DetailField({
  label,
  value,
  numeric = false,
}: {
  label: string;
  value: ReactNode;
  numeric?: boolean;
}) {
  return (
    <div>
      <p className="adm-label">{label}</p>
      <p
        className={`adm-dense mt-0.5 ${numeric ? "tabular-nums" : ""}`}
        style={{ color: "var(--text)" }}
      >
        {value ?? "—"}
      </p>
    </div>
  );
}

/** Section heading inside a drawer body. */
export function DetailSection({
  title,
  meta,
  children,
}: {
  title: string;
  meta?: string;
  children: ReactNode;
}) {
  return (
    <section>
      <div className="flex items-baseline justify-between gap-3 mb-2">
        <h3 className="adm-card-title">{title}</h3>
        {meta && <span className="adm-meta">{meta}</span>}
      </div>
      {children}
    </section>
  );
}
