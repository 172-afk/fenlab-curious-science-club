import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { cleanSearch, type ListSearch } from "@/data/filter";
import { AREAS, GRADES, type Area, type Grade } from "@/data/types";
import { useFenlabStore } from "@/hooks/use-fenlab-store";
import { cn } from "@/lib/utils";

type FilterPath = "/" | "/karikaturler" | "/deneyler";

const chip = (active: boolean, small = false) =>
  cn(
    "inline-flex items-center rounded-full border-2 font-extrabold transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50",
    small ? "h-11 px-4 text-sm" : "h-12 px-5 text-base",
    active
      ? "border-primary bg-primary text-primary-foreground shadow-pop"
      : "border-border bg-card text-foreground hover:border-primary hover:text-primary",
  );

export function GradeFilter({ to, value }: { to: FilterPath; value: ListSearch }) {
  const { setGrade } = useFenlabStore();
  const options: { label: string; grade: Grade | undefined }[] = [
    { label: "Tümü", grade: undefined },
    ...GRADES.map((g) => ({ label: `${g}. Sınıf`, grade: g })),
  ];
  return (
    <nav aria-label="Sınıf düzeyi filtresi" className="-mx-4 overflow-x-auto px-4 pb-1">
      <ul className="flex w-max gap-2">
        {options.map((o) => {
          const active = o.grade === value.sinif;
          return (
            <li key={o.label}>
              <Link
                to={to}
                search={cleanSearch({ ...value, sinif: o.grade })}
                resetScroll={false}
                onClick={() => setGrade(o.grade)}
                aria-current={active ? "true" : undefined}
                className={chip(active)}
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

/** Konu araması, sınıf ve öğrenme alanı filtreleri; hepsi adres çubuğunda tutulur. */
export function FilterBar({ to, value, placeholder }: { to: FilterPath; value: ListSearch; placeholder: string }) {
  const navigate = useNavigate();
  const [text, setText] = useState(value.q ?? "");
  const urlQ = value.q;
  useEffect(() => {
    setText((t) => (cleanSearch({ q: t }).q === urlQ ? t : (urlQ ?? "")));
  }, [urlQ]);

  const areas: { label: string; area: Area | undefined }[] = [
    { label: "Tüm Alanlar", area: undefined },
    ...AREAS.map((a) => ({ label: a, area: a })),
  ];
  return (
    <div className="flex flex-col gap-3">
      <div className="relative max-w-xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <input
          type="search"
          aria-label="Konu ara"
          placeholder={placeholder}
          maxLength={60}
          value={text}
          onChange={(e) => {
            const q = e.target.value;
            setText(q);
            void navigate({ to, search: cleanSearch({ ...value, q }), replace: true, resetScroll: false });
          }}
          className="h-12 w-full rounded-2xl border-2 border-border bg-card pl-12 pr-4 text-base font-semibold placeholder:font-normal placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50"
        />
      </div>
      <GradeFilter to={to} value={value} />
      <nav aria-label="Öğrenme alanı filtresi" className="-mx-4 overflow-x-auto px-4 pb-1">
        <ul className="flex w-max gap-2">
          {areas.map((o) => {
            const active = o.area === value.alan;
            return (
              <li key={o.label}>
                <Link
                  to={to}
                  search={cleanSearch({ ...value, alan: o.area })}
                  resetScroll={false}
                  aria-current={active ? "true" : undefined}
                  className={chip(active, true)}
                >
                  {o.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

export function GradeBadge({ grade }: { grade: Grade }) {
  return (
    <span className="inline-flex items-center rounded-full bg-warning px-2.5 py-0.5 text-xs font-extrabold text-warning-foreground">
      {grade}. Sınıf
    </span>
  );
}
