import { motion } from "framer-motion";
import { prefersReducedMotion } from "../format";

interface SectionProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

/** Titled section wrapper with a consistent header row. */
export default function Section({
  title,
  subtitle,
  actions,
  icon,
  children,
}: SectionProps) {
  const reducedMotion = prefersReducedMotion();
  return (
    <motion.section
      initial={reducedMotion ? {} : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {icon && <span style={{ color: "var(--accent-hover)" }}>{icon}</span>}
          <div>
            <h2 className="adm-card-title">{title}</h2>
            {subtitle && <p className="adm-meta mt-0.5">{subtitle}</p>}
          </div>
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
      {children}
    </motion.section>
  );
}
