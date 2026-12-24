import { Link } from "@tanstack/react-router";
import { GRADES, type Grade } from "@/data/types";
import { cn } from "@/lib/utils";

type FilterPath = "/" | "/karikaturler" | "/deneyler";

export function GradeFilter({ to, value }: { to: FilterPath; value: Grade | undefined }) {
  const options: { label: string; grade: Grade | undefined }[] = [
    { label: "Tümü", grade: undefined },
    ...GRADES.map((g) => ({ label: `${g}. Sınıf`, grade: g })),
  ];
  return (
    <nav aria-label="Sınıf düzeyi filtresi" className="-mx-4 overflow-x-auto px-4 pb-1">
      <ul className="flex w-max gap-2">
        {options.map((o) => {
          const active = o.grade === value;
          return (
            <li key={o.label}>
              <Link
                to={to}
                search={o.grade ? { sinif: o.grade } : {}}
                resetScroll={false}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "inline-flex h-12 items-center rounded-full border-2 px-5 text-base font-extrabold transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50",
                  active
                    ? "border-primary bg-primary text-primary-foreground shadow-pop"
                    : "border-border bg-card text-foreground hover:border-primary hover:text-primary",
                )}
              >
                {o.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function GradeBadge({ grade }: { grade: Grade }) {
  return (
    <span className="inline-flex items-center rounded-full bg-warning px-2.5 py-0.5 text-xs font-extrabold text-warning-foreground">
      {grade}. Sınıf
    </span>
  );
}
