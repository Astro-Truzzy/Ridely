import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  name: string;
  path: string;
}

/**
 * Visible breadcrumb trail. Pages pass the same array to
 * `breadcrumbSchema()` so the markup and the structured data always match.
 */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="rd-eyebrow flex flex-wrap items-center gap-1.5 text-[0.65rem]">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {isLast ? (
                <span aria-current="page" className="text-muted-2">
                  {item.name}
                </span>
              ) : (
                <>
                  <Link
                    to={item.path}
                    className="text-muted transition-colors hover:text-ink"
                  >
                    {item.name}
                  </Link>
                  <ChevronRight
                    aria-hidden="true"
                    className="h-3 w-3 text-muted-2"
                  />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
