import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type AdminRole = "super_admin" | "ops" | "finance";

interface AdminSession {
  token: string | null;
  role: AdminRole | null;
  signIn: (token: string, role: AdminRole) => void;
  signOut: () => void;
}

const KEY = "ridely_admin_token";
const ROLE_KEY = "ridely_admin_role";

const Ctx = createContext<AdminSession | null>(null);

export function AdminSessionProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => sessionStorage.getItem(KEY));
  const [role, setRole] = useState<AdminRole | null>(() => {
    const r = sessionStorage.getItem(ROLE_KEY);
    return r === "super_admin" || r === "ops" || r === "finance" ? r : null;
  });

  const signIn = useCallback((t: string, r: AdminRole) => {
    sessionStorage.setItem(KEY, t);
    sessionStorage.setItem(ROLE_KEY, r);
    setToken(t);
    setRole(r);
  }, []);

  const signOut = useCallback(() => {
    sessionStorage.removeItem(KEY);
    sessionStorage.removeItem(ROLE_KEY);
    setToken(null);
    setRole(null);
  }, []);

  const value = useMemo(() => ({ token, role, signIn, signOut }), [token, role, signIn, signOut]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAdminSession(): AdminSession {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAdminSession must be used inside AdminSessionProvider");
  return ctx;
}

/** Areas a role can write. Reads: everyone authenticated. Support: reserved, no console. */
export function canWrite(role: AdminRole | null, area: "verification" | "users" | "finance"): boolean {
  if (role === "super_admin") return true;
  if (role === "ops") return area === "verification";
  if (role === "finance") return area === "finance";
  return false;
}

export function canRead(role: AdminRole | null, section: string): boolean {
  if (role === "super_admin") return true;
  if (role === "ops") return section !== "audit";
  // Finance: no staff roster (users) and no audit log; can view verification
  // applications read-only (POSTs 403 server-side).
  if (role === "finance") return section !== "users" && section !== "audit";
  return false;
}

/** Sections visible in the sidebar for a role. Convenience only — server re-checks. */
export function visibleSections(role: AdminRole | null): string[] {
  if (role === "ops") return ["overview", "users", "deliveries", "verification", "traffic"];
  // Finance: can VIEW verification (read-only; POST 403s), plus money areas.
  if (role === "finance") return ["overview", "deliveries", "finance", "verification", "traffic"];
  // super_admin (and unknown): everything incl. the audit log.
  return ["overview", "users", "deliveries", "finance", "verification", "traffic", "audit"];
}
