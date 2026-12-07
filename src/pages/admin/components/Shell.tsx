import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Menu, Search, Command } from "lucide-react";
import { useAdminSession, visibleSections, type AdminRole } from "../session";
import { buildNav, SECTION_TITLES, type SectionId } from "../nav";
import Sidebar from "./Sidebar";
import CommandPalette from "./CommandPalette";
import RoleBadge from "./RoleBadge";
import { prefersReducedMotion } from "../format";
import "../admin-tokens.css";

interface ShellProps {
  active: SectionId;
  onSelect: (id: SectionId) => void;
  onRefresh: () => void;
  refreshing: boolean;
  error?: string;
  pendingVerifications?: number;
  children: React.ReactNode;
}

const VALID: SectionId[] = [
  "overview",
  "users",
  "deliveries",
  "finance",
  "verification",
  "traffic",
  "audit",
];

/** Route guard: unknown tab -> overview; role-hidden tab -> overview. */
export function resolveSection(tab: string | null, role: AdminRole | null): SectionId {
  const id = (tab ?? "overview") as SectionId;
  if (!VALID.includes(id)) return "overview";
  return visibleSections(role).includes(id) ? id : "overview";
}

export type { AdminRole };

/**
 * Persistent shell. The sidebar never remounts across tab switches — only
 * the content column below re-renders. Top bar: 56px, title left, actions
 * right. Under 1024px the sidebar becomes a drawer.
 */
export default function Shell({
  active,
  onSelect,
  onRefresh,
  refreshing,
  error,
  pendingVerifications,
  children,
}: ShellProps) {
  const reducedMotion = prefersReducedMotion();
  const navigate = useNavigate();
  const { role, signOut } = useAdminSession();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const goToLogin = () => {
    signOut();
    navigate("/admin/login", { replace: true });
  };

  const nav = buildNav(pendingVerifications ?? 0).filter((n) => visibleSections(role).includes(n.id));

  return (
    <div className="adm-scope min-h-screen">
      <Sidebar
        nav={nav}
        active={active}
        onSelect={onSelect}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        onRefresh={onRefresh}
        onLogout={goToLogin}
        refreshing={refreshing}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div
        className={`transition-[padding] duration-300 ${
          collapsed ? "lg:pl-[76px]" : "lg:pl-[240px]"
        }`}
      >
        <header
          className="sticky top-0 z-30 flex items-center gap-3 px-4 sm:px-6"
          style={{ height: 56, background: "var(--canvas)", borderBottom: "1px solid var(--border)" }}
        >
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-1.5 -ml-1 rounded-lg"
            style={{ color: "var(--text-muted)" }}
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="adm-card-title hidden lg:block">{SECTION_TITLES[active]}</h1>
          {refreshing && <span className="adm-meta">Refreshing…</span>}
          <div className="ml-auto flex items-center gap-2">
<RoleBadge role={role} />
            <button
              type="button"
              className="adm-btn adm-btn-secondary"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="adm-mono hidden sm:inline-flex items-center gap-0.5 text-[11px] opacity-70">
                <Command className="w-3 h-3" />K
              </kbd>
            </button>
          </div>
        </header>

        <main className="px-4 sm:px-6 py-8 w-full">
          {error && (
            <p className="text-center mb-6 adm-dense" style={{ color: "var(--danger)" }}>
              {error}
            </p>
          )}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={reducedMotion ? {} : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? {} : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelect={onSelect}
        onRefresh={onRefresh}
        onLogout={goToLogin}
        nav={nav}
      />
    </div>
  );
}
