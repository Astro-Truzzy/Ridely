import type { ReactNode } from "react";

/** Three-up feature cards used across the service pages. */
export function FeatureGrid({
  items,
  columns = 3,
}: {
  items: { id?: string; title: string; body: string; icon?: ReactNode }[];
  columns?: 2 | 3 | 4;
}) {
  const gridClass =
    columns === 2
      ? "sm:grid-cols-2"
      : columns === 4
        ? "sm:grid-cols-2 lg:grid-cols-4"
        : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={`grid gap-4 ${gridClass}`}>
      {items.map((item) => (
        <div
          key={item.title}
          id={item.id}
          className="rd-card rd-card--lift scroll-mt-28 p-5 md:p-6"
        >
          {item.icon ? (
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-[10px] border border-line bg-blue-tint text-blue">
              {item.icon}
            </div>
          ) : null}
          <h3 className="rd-h3 text-base text-ink">{item.title}</h3>
          <p className="rd-body mt-2 text-sm text-muted">{item.body}</p>
        </div>
      ))}
    </div>
  );
}

/** Numbered walkthrough — the same visual rhythm as the homepage process. */
export function StepList({
  steps,
}: {
  steps: { title: string; body: string }[];
}) {
  return (
    <ol className="relative space-y-5">
      <span
        aria-hidden="true"
        className="absolute left-[17px] top-2 bottom-2 w-px bg-line"
      />
      {steps.map((step, index) => (
        <li key={step.title} className="relative flex gap-4">
          <span
            className="rd-num relative z-1 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-line-strong bg-card text-sm font-semibold text-ink shadow-[var(--shadow-1)]"
            aria-hidden="true"
          >
            {index + 1}
          </span>
          <div className="pt-1">
            <h3 className="rd-h3 text-base text-ink">{step.title}</h3>
            <p className="rd-body mt-1 text-sm text-muted">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Neighbourhood / item chips. */
export function ChipList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-line bg-card px-3 py-1.5 text-sm text-ink-2 shadow-[var(--shadow-1)]"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Inline callout for caveats, safety notes and "not yet live" honesty. */
export function Callout({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <aside className="rounded-[14px] border border-line bg-paper-2 p-5">
      <h3 className="rd-eyebrow text-blue">{title}</h3>
      <div className="rd-body mt-2 text-sm text-ink-2">{children}</div>
    </aside>
  );
}

/** Key/value table for price breakdowns and delivery specs. */
export function SpecTable({
  rows,
}: {
  rows: { label: string; value: ReactNode }[];
}) {
  return (
    <dl className="divide-y divide-line overflow-hidden rounded-[14px] border border-line bg-card">
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex items-baseline justify-between gap-6 px-5 py-3.5"
        >
          <dt className="rd-body text-sm text-muted">{row.label}</dt>
          <dd className="rd-num text-sm font-semibold text-ink">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
