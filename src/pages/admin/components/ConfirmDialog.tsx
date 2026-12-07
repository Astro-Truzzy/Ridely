import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

/**
 * Destructive-action confirmation modal used across the admin dashboard.
 * Kept intentionally small: title, message, and a confirm/cancel pair. The
 * confirm button shows a busy state while the async action runs.
 */
export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Delete",
  loading = false,
  purgeOption,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: React.ReactNode;
  confirmLabel?: string;
  loading?: boolean;
  /**
   * Optional extra-destructive opt-in rendered above the buttons (e.g. "also
   * delete ledger history"). Fully controlled by the caller: label to show,
   * current checked state, and change handler. Pass purgeConfirmText to
   * require typing a word before the box can be checked.
   */
  purgeOption?: {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    purgeConfirmText?: { expected: string; value: string; onChange: (v: string) => void };
  };
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={loading ? undefined : onCancel}
          />
          <motion.div
            className="adm-floating relative w-full max-w-md p-6"
            initial={{ scale: 0.95, y: 8 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 8 }}
            transition={{ duration: 0.15 }}
          >
            <div className="flex items-start gap-3">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                style={{ background: "rgba(255,92,92,0.15)", color: "var(--danger)" }}
              >
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h3 className="adm-card-title">{title}</h3>
                <div className="adm-dense mt-1" style={{ color: "var(--text-muted)" }}>{message}</div>
              </div>
            </div>

            {purgeOption && (
              <label
                className="mt-4 flex cursor-pointer items-start gap-2.5 p-3"
                style={{
                  borderRadius: "var(--radius-input)",
                  border: "1px solid rgba(255,92,92,0.3)",
                  background: "rgba(255,92,92,0.06)",
                }}
              >
                <input
                  type="checkbox"
                  checked={purgeOption.checked}
                  onChange={(e) => purgeOption.onChange(e.target.checked)}
                  disabled={
                    loading ||
                    (purgeOption.purgeConfirmText != null &&
                      purgeOption.purgeConfirmText.value.trim().toLowerCase() !==
                        purgeOption.purgeConfirmText.expected.toLowerCase())
                  }
                  className="mt-0.5 h-4 w-4 shrink-0 accent-red-600"
                />
                <span className="adm-dense" style={{ color: "var(--danger)" }}>{purgeOption.label}</span>
              </label>
            )}
            {purgeOption?.purgeConfirmText && (
              <input
                type="text"
                value={purgeOption.purgeConfirmText.value}
                onChange={(e) => purgeOption.purgeConfirmText!.onChange(e.target.value)}
                disabled={loading}
                placeholder={`Type ${purgeOption.purgeConfirmText.expected} to arm the checkbox above`}
                className="adm-input mt-2"
              />
            )}

            <div className="mt-6 flex justify-end gap-2">
              <button onClick={onCancel} disabled={loading} className="adm-btn adm-btn-secondary">
                Cancel
              </button>
              <button
                onClick={onConfirm}
                disabled={loading}
                className="adm-btn adm-btn-danger-filled"
              >
                {loading ? "Deleting…" : confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
