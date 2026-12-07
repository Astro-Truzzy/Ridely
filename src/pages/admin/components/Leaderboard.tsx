import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { prefersReducedMotion } from "../format";

interface LeaderRow {
  id: string;
  name: string;
  primary: string; // formatted headline metric
  secondary: string; // formatted sub metric
}

export default function Leaderboard({
  title,
  rows,
  accent,
}: {
  title: string;
  rows: LeaderRow[];
  accent?: string;
}) {
  const reducedMotion = prefersReducedMotion();
  const tint = accent ?? "var(--accent)";

  return (
    <div className="adm-panel p-5">
      <div className="flex items-center gap-2 mb-4">
        <Trophy className="w-4 h-4" style={{ color: tint }} />
        <h3 className="adm-card-title">{title}</h3>
      </div>
      {rows.length === 0 ? (
        <p className="adm-dense py-4 text-center" style={{ color: "var(--text-muted)" }}>No data yet</p>
      ) : (
        <div className="space-y-1">
          {rows.map((r, i) => (
            <motion.div
              key={r.id}
              initial={reducedMotion ? {} : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: reducedMotion ? 0 : i * 0.03 }}
              className="flex items-center gap-3 py-1.5"
            >
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                style={
                  i < 3
                    ? { background: tint, color: "#fff" }
                    : { color: "var(--text-muted)", background: "var(--surface-2)" }
                }
              >
                {i + 1}
              </span>
              <span className="adm-dense truncate flex-1" style={{ color: "var(--text)" }}>{r.name}</span>
              <div className="text-right shrink-0">
                <p className="adm-dense font-semibold" style={{ color: "var(--text)" }}>{r.primary}</p>
                <p className="adm-meta">{r.secondary}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
