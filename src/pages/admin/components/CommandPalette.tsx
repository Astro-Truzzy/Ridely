import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, CornerDownLeft } from "lucide-react";
import { SECTION_DESC, type NavItem, type SectionId } from "../nav";
import { prefersReducedMotion } from "../format";
import "../admin-tokens.css";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelect: (id: SectionId) => void;
  onRefresh: () => void;
  onLogout: () => void;
  nav: NavItem[];
}

interface Item {
  id: string;
  label: string;
  hint?: string;
  run: () => void;
}

/**
 * Command palette (Cmd+K / Ctrl+K): navigation + refresh + logout.
 * Filter-as-you-type, arrow-key navigation, Enter to run, Esc to close.
 */
export default function CommandPalette({ open, onClose, onSelect, onRefresh, onLogout, nav }: CommandPaletteProps) {
  const reducedMotion = prefersReducedMotion();
  const [q, setQ] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: Item[] = useMemo(
    () => [
      ...nav.map((n) => ({
        id: `go-${n.id}`,
        label: `Go to ${n.label}`,
        hint: SECTION_DESC[n.id],
        run: () => onSelect(n.id),
      })),
      { id: "refresh", label: "Refresh data", run: onRefresh },
      { id: "logout", label: "Log out", run: onLogout },
    ],
    [nav, onSelect, onRefresh, onLogout],
  );

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return items;
    return items.filter((i) => i.label.toLowerCase().includes(needle));
  }, [items, q]);

  useEffect(() => {
    if (open) {
      setQ("");
      setIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open ]);

  useEffect(() => setIndex(0), [q]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowDown") {
        e.preventDefault();
        setIndex((i) => Math.min(i + 1, filtered.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        const item = filtered[index];
        if (item) {
          item.run();
          onClose();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered, index, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.12 }}
        >
          <div className="absolute inset-0 bg-black/60" onClick={onClose} aria-hidden="true" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="adm-floating relative w-full max-w-md overflow-hidden"
            initial={reducedMotion ? {} : { scale: 0.98, y: -6 }}
            animate={{ scale: 1, y: 0 }}
            exit={reducedMotion ? {} : { scale: 0.98, y: -6 }}
            transition={{ duration: reducedMotion ? 0 : 0.18, ease: "cubic-bezier(0.2, 0, 0, 1)" }}
          >
            <div className="flex items-center gap-2 px-4 border-b" style={{ borderColor: "var(--border)" }}>
              <Search className="w-4 h-4" style={{ color: "var(--text-subtle)" }} />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Type a command or section…"
                aria-label="Command search"
                className="flex-1 bg-transparent py-3 adm-dense outline-none placeholder:text-[var(--text-disabled)]"
              />
              <kbd className="adm-mono text-[11px] px-1.5 py-0.5 rounded border" style={{ borderColor: "var(--border)", color: "var(--text-subtle)" }}>
                esc
              </kbd>
            </div>
            <div className="max-h-64 overflow-y-auto p-1.5" role="listbox" aria-label="Commands">
              {filtered.length === 0 && (
                <p className="adm-meta px-3 py-4 text-center">No matching command</p>
              )}
              {filtered.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={i === index}
                  onMouseEnter={() => setIndex(i)}
                  onClick={() => {
                    item.run();
                    onClose();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg adm-dense text-left"
                  style={{
                    background: i === index ? "var(--accent)" : "transparent",
                    color: i === index ? "#fff" : "var(--text)",
                  }}
                >
                  <span className="flex-1">{item.label}</span>
                  {i === index && <CornerDownLeft className="w-3.5 h-3.5 opacity-70" />}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
