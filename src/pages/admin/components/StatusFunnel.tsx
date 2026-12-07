import { motion } from "framer-motion";
import type { FunnelStage } from "../../../Lib/admin";
import { prefersReducedMotion, formatCompact } from "../format";

// Status palette (reserved) — each stage ships with a label, never color alone.
const BUCKET_COLOR: Record<string, string> = {
  active: "#4d7dff",
  completed: "#34d399",
  cancelled: "#f87171",
};

/**
 * Delivery status funnel — horizontal magnitude bars grouped by real status.
 * Bar length encodes count; the status color is reserved (good/neutral/bad) and
 * always accompanied by the status label.
 */
export default function StatusFunnel({ stages }: { stages: FunnelStage[] }) {
  const reducedMotion = prefersReducedMotion();
  const max = Math.max(...stages.map((s) => s.count), 1);

  if (stages.length === 0) {
    return (
      <div className="adm-dense py-6 text-center" style={{ color: "var(--text-muted)" }}>
        No deliveries yet
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      {stages.map((s, i) => {
        const color = BUCKET_COLOR[s.bucket] ?? "#4d7dff";
        const pct = Math.max((s.count / max) * 100, 2);
        return (
          <div key={`${s.status}-${i}`} className="flex items-center gap-3">
            <span className="w-24 adm-meta capitalize truncate shrink-0">
              {s.status.replace(/_/g, " ")}
            </span>
            <div className="flex-1 h-6 overflow-hidden" style={{ borderRadius: "var(--radius-input)", background: "var(--surface-2)" }}>
              <motion.div
                className="h-full flex items-center justify-end pr-2"
                style={{ background: color, borderRadius: "var(--radius-input)" }}
                initial={reducedMotion ? { width: `${pct}%` } : { width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.5, delay: reducedMotion ? 0 : i * 0.05 }}
              >
                <span className="text-[10px] font-semibold text-black/70">
                  {formatCompact(s.count)}
                </span>
              </motion.div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
