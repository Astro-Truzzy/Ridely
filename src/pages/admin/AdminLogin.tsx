import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminLogin, type AdminRole } from "../../Lib/admin";
import { useAdminSession } from "./session";
import ridelyLogo from "../../assets/brand";
import "./admin-tokens.css";

const ROLE_OPTIONS: { id: AdminRole; label: string; hint: string }[] = [
  { id: "super_admin", label: "Super admin", hint: "Full access, incl. roles and audit" },
  { id: "ops", label: "Operations", hint: "Riders, verification, live ops" },
  { id: "finance", label: "Finance", hint: "Payouts and ledger, read elsewhere" },
];

export default function AdminLogin() {
  const navigate = useNavigate();
  const { signIn } = useAdminSession();
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<AdminRole>("super_admin");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await adminLogin(password, role);
    setLoading(false);

    if ("error" in result) {
      setError(result.error);
      return;
    }

    signIn(result.token, result.role);
    navigate("/admin", { replace: true });
  };

  return (
    <div className="adm-scope min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <img src={ridelyLogo} alt="Ridely" className="h-10 mx-auto mb-4" />
          <h1 className="adm-section-heading">Admin console</h1>
          <p className="adm-meta mt-1">Sign in with your team role</p>
        </div>

        <form onSubmit={handleSubmit} className="adm-card p-6 space-y-4">
          <fieldset>
            <legend className="adm-label mb-2">Role</legend>
            <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Admin role">
              {ROLE_OPTIONS.map((o) => (
                <label
                  key={o.id}
                  className="rounded-lg border px-2 py-2 text-center cursor-pointer transition-colors"
                  style={{
                    borderColor: role === o.id ? "var(--accent)" : "var(--border)",
                    background: role === o.id ? "rgba(23,90,255,0.08)" : "var(--surface-2)",
                  }}
                >
                  <input
                    type="radio"
                    name="role"
                    value={o.id}
                    checked={role === o.id}
                    onChange={() => setRole(o.id)}
                    className="sr-only"
                  />
                  <span className="adm-dense block font-semibold">{o.label}</span>
                  <span className="adm-meta block text-[11px] leading-tight mt-0.5">{o.hint}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="password" className="adm-label mb-1.5 block">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="adm-input"
              placeholder={`Enter ${role} password`}
              required
              autoFocus
            />
          </div>

          {error && (
            <p className="adm-dense" style={{ color: "var(--danger)" }} role="alert">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading} className="adm-btn adm-btn-primary w-full">
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
