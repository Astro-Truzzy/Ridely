import { ShieldCheck } from "lucide-react";
import type { AdminRole } from "../session";
import "../admin-tokens.css";

const LABEL: Record<AdminRole, string> = {
  super_admin: "Super admin",
  ops: "Ops",
  finance: "Finance",
};

/**
 * The signed-in role, shown in the top bar. Roles decide what each person
 * can see and do, so it should always be visible; the server is still the
 * only gate (this label is read from the session, never trusted for access).
 */
export default function RoleBadge({ role }: { role: AdminRole | null }) {
  if (!role) return null;
  return (
    <span
      className="adm-pill adm-pill-info"
      title={`Signed in as ${LABEL[role]}. Server enforces what this role may do.`}
    >
      <ShieldCheck className="w-3 h-3" style={{ color: "inherit" }} />
      {LABEL[role]}
    </span>
  );
}
