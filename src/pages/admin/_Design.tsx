import { useEffect, useState, type ReactNode } from "react";
import "./admin-tokens.css";

/* Phase 1 reference screen. Self-contained: no product logic, no fetches. */

const FULL_SERIES = [
  42, 55, 48, 61, 58, 70, 66, 74, 69, 82, 78, 90, 86, 94, 91, 103, 98, 110,
  106, 118, 114, 121, 117, 129, 126, 134, 131, 140, 138, 146,
];
const SPARSE_SERIES = [64, 71];

function Sparkline({ data }: { data: number[] }) {
  const w = 96;
  const h = 32;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const span = Math.max(max - min, 1);
  const pts = data
    .map((v, i) => `${(i / (data.length - 1)) * w},${h - 3 - ((v - min) / span) * (h - 6)}`)
    .join(" ");
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <polyline points={pts} fill="none" stroke="var(--accent)" strokeWidth="2" />
    </svg>
  );
}

function LineChart({ data, dashedCompare = false }: { data: number[]; dashedCompare?: boolean }) {
  const w = 560;
  const h = 180;
  const padL = 40;
  const padB = 22;
  const padT = 12;
  const iw = w - padL - 8;
  const ih = h - padT - padB;
  const max = Math.max(...data, 1);
  const x = (i: number) => padL + (i / Math.max(data.length - 1, 1)) * iw;
  const y = (v: number) => padT + ih - (v / max) * ih;
  const line = data.map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `${line} L${x(data.length - 1).toFixed(1)},${(padT + ih).toFixed(1)} L${x(0).toFixed(1)},${(padT + ih).toFixed(1)} Z`;
  const ticks = [0.25, 0.5, 0.75, 1].map((f) => padT + ih * (1 - f));
  const last = data[data.length - 1];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label="Revenue, last 30 days">
      <defs>
        <linearGradient id="adm-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.1" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {ticks.map((t, i) => (
        <line key={i} x1={padL} x2={w - 8} y1={t} y2={t} className="adm-chart-grid" />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <text key={i} x={padL - 6} y={ticks[i] + 4} textAnchor="end" className="adm-chart-axis">
          {Math.round(max * (0.25 * (i + 1)))}
        </text>
      ))}
      {data.map((_, i) =>
        i % 7 === 0 ? (
          <text key={i} x={x(i)} y={h - 6} textAnchor="middle" className="adm-chart-axis">
            {`D${i + 1}`}
          </text>
        ) : null,
      )}
      {dashedCompare && (
        <polyline
          points={data.map((v, i) => `${x(i).toFixed(1)},${(y(v * 0.82)).toFixed(1)}`).join(" ")}
          fill="none"
          stroke="var(--text-subtle)"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
      )}
      <path d={area} fill="url(#adm-area)" />
      <path d={line} fill="none" stroke="var(--accent)" strokeWidth="2" />
      <circle cx={x(data.length - 1)} cy={y(last)} r="3.5" fill="var(--accent)" />
      <text x={Math.min(x(data.length - 1) - 4, w - 52)} y={y(last) - 10} className="adm-chart-axis" fill="var(--text)">
        {last}
      </text>
    </svg>
  );
}

function Bars({ data, height = 140 }: { data: number[]; height?: number }) {
  const max = Math.max(...data, 1);
  return (
    <div className="flex items-end gap-[3px]" style={{ height }} role="img" aria-label="Bar values">
      {data.map((v, i) => (
        <div
          key={i}
          className="flex-1 rounded-t-[4px]"
          style={{ height: `${Math.max((v / max) * 100, 4)}%`, background: "var(--accent)", opacity: 0.9 }}
          title={`${v}`}
        />
      ))}
    </div>
  );
}

const ROWS = [
  { id: "DL-8842", rider: "A. Musa", vehicle: "Bike · KT 412 XA", age: "2h", docs: "4/4", status: "In transit", amount: 1200, tone: "info" },
  { id: "DL-8843", rider: "C. Obi", vehicle: "Car · BD 903 LM", age: "26m", docs: "3/4", status: "Assigned", amount: 3400, tone: "neutral" },
  { id: "DL-8841", rider: "S. Ade", vehicle: "Bike · KT 118 QZ", age: "1h", docs: "4/4", status: "Delivered", amount: 950, tone: "success" },
  { id: "DL-8839", rider: "F. Bello", vehicle: "Van · BD 551 AA", age: "3h", docs: "2/4", status: "Unassigned", amount: 12750, tone: "warning" },
] as const;

function Section({ title, sub, children }: { title: string; sub?: string; children: ReactNode }) {
  return (
    <section className="adm-card p-5 space-y-4">
      <div>
        <h2 className="adm-card-title">{title}</h2>
        {sub && <p className="adm-meta mt-0.5">{sub}</p>}
      </div>
      {children}
    </section>
  );
}

export default function DesignReference() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [selected, setSelected] = useState(0);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
    return () => document.documentElement.classList.remove("light");
  }, [theme]);

  return (
    <div className="adm-scope min-h-screen">
      <header
        className="sticky top-0 z-30 flex items-center gap-3 px-4 sm:px-6"
        style={{ height: 56, background: "var(--canvas)", borderBottom: "1px solid var(--border)" }}
      >
        <h1 className="adm-card-title">Design reference</h1>
        <span className="adm-meta">/admin/_design · Phase 1 gate</span>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            className="adm-btn adm-btn-secondary"
            onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            aria-pressed={theme === "light"}
          >
            {theme === "dark" ? "Light preview" : "Dark preview"}
          </button>
          <button type="button" className="adm-btn adm-btn-primary">
            Export
          </button>
        </div>
      </header>

      <main className="px-4 sm:px-6 py-8 space-y-6 w-full max-w-6xl mx-auto">
        <div className="adm-stale" role="status">
          <span aria-hidden="true">●</span>
          <span>Stale preview — static tokens, no live data. Disconnected state renders like this and never looks live.</span>
        </div>

        {/* Type ramp */}
        <Section title="Type ramp" sub="One family · tabular numerals · sentence case">
          <div className="space-y-3">
            <p className="adm-page-title">Page title 28/36</p>
            <p className="adm-section-heading">Section heading 20/28</p>
            <p className="adm-card-title">Card title 16/24</p>
            <p className="adm-body">Body 14/22 — the sentence an operator reads when something needs a decision.</p>
            <p className="adm-dense">Dense 13/20 — the workhorse. Rider rows, ledger rows, queue rows.</p>
            <p className="adm-meta">Meta 12/18 — timestamps, subtitles, helper text.</p>
            <p className="adm-label">Table header · 11/16 · uppercase</p>
            <p className="adm-hero-number">₦184,200</p>
            <p className="adm-dense">
              Identifiers use monospace: <code>DL-8842</code> · <code>TXN-99120</code> · <code>+234 803 000 1142</code>
            </p>
          </div>
        </Section>

        {/* Surfaces + text */}
        <Section title="Surface ladder" sub="Borders, not shadows · one elevation only">
          <div className="grid sm:grid-cols-4 gap-3">
            {[
              ["--canvas", "#08090C", "Page"],
              ["--surface-1", "#0E1014", "Cards · tables"],
              ["--surface-2", "#14171D", "Hover · inputs"],
              ["--surface-3", "#1B1F27", "Popovers · drawers"],
            ].map(([name, hex, use]) => (
              <div key={name} className="rounded-[10px] border p-3" style={{ borderColor: "var(--border)", background: "var(--surface-1)" }}>
                <div className="h-12 rounded-md border" style={{ background: `var(${name})`, borderColor: "var(--border)" }} />
                <p className="adm-dense mt-2 adm-mono">{name}</p>
                <p className="adm-meta adm-mono">{hex}</p>
                <p className="adm-meta">{use}</p>
              </div>
            ))}
          </div>
          <div className="grid sm:grid-cols-4 gap-3 adm-dense">
            <div><span style={{ color: "var(--text)" }}>Text 92%</span><p className="adm-meta">--text</p></div>
            <div><span style={{ color: "var(--text-muted)" }}>Text muted 62%</span><p className="adm-meta">--text-muted</p></div>
            <div><span style={{ color: "var(--text-subtle)" }}>Text subtle 40%</span><p className="adm-meta">--text-subtle</p></div>
            <div><span style={{ color: "var(--text-disabled)" }}>Text disabled 24%</span><p className="adm-meta">--text-disabled</p></div>
          </div>
        </Section>

        {/* Buttons, inputs, pills */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Section title="Buttons" sub="One primary per view">
            <div className="flex flex-wrap gap-2">
              <button type="button" className="adm-btn adm-btn-primary">Primary</button>
              <button type="button" className="adm-btn adm-btn-secondary">Secondary</button>
              <button type="button" className="adm-btn adm-btn-danger-ghost">Destructive</button>
              <button type="button" className="adm-btn adm-btn-primary" disabled>Disabled</button>
            </div>
            <p className="adm-meta">Destructive fills only inside the confirming modal, with a typed confirmation and a consequence sentence.</p>
          </Section>
          <Section title="Inputs" sub="36px · surface-2 · hairline border">
            <div className="space-y-2 max-w-sm">
              <label className="adm-label" htmlFor="d-search">Search</label>
              <input id="d-search" className="adm-input" placeholder="Search rider, delivery, ref…" />
              <label className="adm-label" htmlFor="d-disabled">Disabled</label>
              <input id="d-disabled" className="adm-input" placeholder="Unavailable while loading" disabled />
            </div>
          </Section>
        </div>

        <Section title="Status pills" sub="Dot + colour + label · never colour alone">
          <div className="flex flex-wrap gap-2">
            <span className="adm-pill adm-pill-success"><i />Delivered</span>
            <span className="adm-pill adm-pill-warning"><i />Expiring</span>
            <span className="adm-pill adm-pill-danger"><i />Failed</span>
            <span className="adm-pill adm-pill-info"><i />In transit</span>
            <span className="adm-pill adm-pill-neutral"><i />Queued</span>
            <span className="adm-delta adm-delta-up">+12% vs last 30d</span>
            <span className="adm-delta adm-delta-down">−3% vs last 30d</span>
          </div>
        </Section>

        {/* Stat tile */}
        <Section title="Stat tile" sub="Number plus judgement · no decorative icon · no count-up">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              ["Active riders", "1,284", "up", "+3 today"],
              ["Needs review", "7", "flat", "SLA 4h"],
              ["Revenue · 30d", "₦184,200", "up", "+12% vs prior"],
              ["Wallet float", "₦91,400", "down", "−1.2%"],
            ].map(([label, value, dir, note]) => (
              <div key={label} className="adm-card p-5">
                <p className="adm-meta">{label}</p>
                <p className="adm-hero-number mt-1">{value}</p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className={`adm-delta ${dir === "up" ? "adm-delta-up" : dir === "down" ? "adm-delta-down" : "adm-delta-flat"}`}>
                    {note}
                  </span>
                  <Sparkline data={FULL_SERIES.slice(0, 12)} />
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Tables */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Section title="Real table" sub="44px rows · sticky 36px header · numerals right-aligned">
            <div className="adm-table-wrap">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th scope="col" aria-sort="descending">Delivery <span className="adm-sort">▾</span></th>
                    <th scope="col">Rider <span className="adm-sort">▾</span></th>
                    <th scope="col" className="adm-num">Amount <span className="adm-sort">▾</span></th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((r, i) => (
                    <tr key={r.id} className={i === selected ? "adm-selected" : ""} onClick={() => setSelected(i)}>
                      <td className="adm-mono">{r.id}<div className="adm-meta">{r.vehicle}</div></td>
                      <td>{r.rider}<div className="adm-meta">{r.age} ago · {r.docs} docs</div></td>
                      <td className="adm-num">₦{r.amount.toLocaleString("en-NG")}</td>
                      <td><span className={`adm-pill adm-pill-${r.tone}`}><i />{r.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
          <Section title="Table skeleton" sub="Identical dimensions · zero layout shift">
            <div className="adm-table-wrap" aria-hidden="true">
              <div className="flex items-center gap-4 px-4" style={{ height: 36 }}>
                {[120, 90, 70, 110].map((w, i) => (
                  <div key={i} className="adm-skeleton h-3" style={{ width: w }} />
                ))}
              </div>
              {[0, 1, 2, 3].map((r) => (
                <div key={r} className="flex items-center gap-4 px-4 border-t" style={{ height: 44, borderColor: "var(--border)" }}>
                  {[140, 110, 80, 90].map((w, i) => (
                    <div key={i} className="adm-skeleton h-3.5" style={{ width: w }} />
                  ))}
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* Charts */}
        <Section title="Charts" sub="Horizontal gridlines only · 2px line · 10%→0% area fill">
          <div className="grid lg:grid-cols-3 gap-4">
            <div className="rounded-[10px] border p-4" style={{ borderColor: "var(--border)" }}>
              <p className="adm-card-title">Loaded</p>
              <p className="adm-meta mb-2">Revenue · 30 days · prior period dashed</p>
              <LineChart data={FULL_SERIES} dashedCompare />
            </div>
            <div className="rounded-[10px] border p-4" style={{ borderColor: "var(--border)" }}>
              <p className="adm-card-title">Sparse</p>
              <p className="adm-meta mb-2">2 days of history · real axis, deliberate state</p>
              <Bars data={SPARSE_SERIES} />
              <p className="adm-meta mt-2">Only 2 points — axis shown, no judgement yet.</p>
            </div>
            <div className="rounded-[10px] border p-4" style={{ borderColor: "var(--border)" }}>
              <p className="adm-card-title">Empty</p>
              <p className="adm-meta mb-2">No payouts this period</p>
              <div className="flex items-center justify-center adm-meta" style={{ height: 140 }}>
                No payouts recorded — new payouts appear here.
              </div>
            </div>
          </div>
        </Section>

        {/* Four states */}
        <Section title="Data states" sub="Designed before any screen ships">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-[10px] border p-6 text-center" style={{ borderColor: "var(--border)" }}>
              <p className="adm-card-title">Empty — no data</p>
              <p className="adm-meta mt-1">No riders awaiting review.</p>
              <button type="button" className="adm-btn adm-btn-secondary mt-3">Invite a rider</button>
            </div>
            <div className="rounded-[10px] border p-6 text-center" style={{ borderColor: "var(--border)" }}>
              <p className="adm-card-title">Empty — filtered</p>
              <p className="adm-meta mt-1">No results for “{filter || "kt 412"}”.</p>
              <div className="mt-3 flex justify-center gap-2">
                <input className="adm-input max-w-[200px]" value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Filter…" aria-label="Filter demo" />
                <button type="button" className="adm-btn adm-btn-secondary" onClick={() => setFilter("")}>Clear filters</button>
              </div>
            </div>
            <div className="rounded-[10px] border p-6" style={{ borderColor: "var(--border)" }} aria-hidden="true">
              <p className="adm-card-title">Loading</p>
              <p className="adm-meta mb-3">Skeleton at final dimensions.</p>
              <div className="space-y-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="adm-skeleton" style={{ height: 44 }} />
                ))}
              </div>
            </div>
            <div className="rounded-[10px] border p-6 text-center" style={{ borderColor: "var(--border)" }}>
              <p className="adm-card-title">Error</p>
              <p className="adm-meta mt-1">Ledger failed to load. Queues above still work.</p>
              <button type="button" className="adm-btn adm-btn-secondary mt-3">Retry</button>
            </div>
          </div>
        </Section>

        <p className="adm-meta" style={{ maxWidth: "72ch" }}>
          Review checklist for this screen: numerals right-aligned and tabular. One primary button in the top bar.
          No layout shift between skeleton and table. Status readable without colour. Keyboard operable. No decorative element remains.
        </p>
      </main>
    </div>
  );
}
