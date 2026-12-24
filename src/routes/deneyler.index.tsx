import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { ExperimentCard } from "@/components/ExperimentCard";
import { GradeFilter } from "@/components/GradeFilter";
import { experiments } from "@/data/experiments";
import { parseGrade, type Grade } from "@/data/types";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/deneyler/")({
  validateSearch: (search: Record<string, unknown>): { sinif?: Grade } => {
    const sinif = parseGrade(search["sinif"]);
    return sinif ? { sinif } : {};
  },
  head: () => ({
    meta: seo(
      "Mini Deney Laboratuvarı | FenLab",
      "Evde veya okulda yapabileceğin güvenli mini fen deneyleri: malzemeler, adımlar, açıklama ve sanal gözlem.",
    ),
  }),
  component: ExperimentsPage,
});

function ExperimentsPage() {
  const { sinif } = Route.useSearch();
  const list = sinif ? experiments.filter((e) => e.grade === sinif) : experiments;
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Mini Deney Laboratuvarı</h1>
      <p className="mt-2 max-w-2xl text-lg text-muted-foreground">
        Evde ya da okulda, kolay bulunan malzemelerle yapabileceğin deneyler.
      </p>
      <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-success-soft px-4 py-2 text-sm font-bold text-success-strong">
        <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
        Deneyleri bir yetişkine haber vererek yap.
      </p>
      <div className="mt-5">
        <GradeFilter to="/deneyler" value={sinif} />
      </div>
      {list.length > 0 ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((e) => (
            <ExperimentCard key={e.id} experiment={e} />
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-2xl bg-muted p-5 font-semibold text-muted-foreground">
          Bu sınıf için henüz deney yok. Yakında eklenecek!
        </p>
      )}
    </div>
  );
}
