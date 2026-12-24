import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Clock, HelpCircle, ListChecks, Package, ShieldCheck } from "lucide-react";
import { ExperimentLab } from "@/components/ExperimentLab";
import { FavoriteButton } from "@/components/FavoriteButton";
import { GradeBadge } from "@/components/GradeFilter";
import { getExperiment } from "@/data/experiments";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/deneyler/$deneyId")({
  loader: ({ params }) => {
    const experiment = getExperiment(params.deneyId);
    if (!experiment) throw notFound();
    return { title: experiment.title, summary: experiment.summary };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? seo(`${loaderData.title} | FenLab Mini Deney`, loaderData.summary)
      : [...seo("Deney bulunamadı | FenLab", "Aradığın deney bulunamadı."), { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: ExperimentNotFound,
  errorComponent: ExperimentNotFound,
  component: ExperimentPage,
});

const backLink =
  "inline-flex h-11 items-center gap-2 rounded-xl px-2 text-base font-extrabold text-primary hover:underline focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50";

function ExperimentNotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <h1 className="text-3xl font-extrabold">Bu deneyi bulamadık</h1>
      <p className="mt-2 text-muted-foreground">Deney kaldırılmış ya da adres yanlış yazılmış olabilir.</p>
      <Link to="/deneyler" className={`${backLink} mt-4`}>
        <ArrowLeft className="size-5" aria-hidden="true" />
        Tüm deneylere dön
      </Link>
    </div>
  );
}

function ExperimentPage() {
  const { deneyId } = Route.useParams();
  const experiment = getExperiment(deneyId);
  if (!experiment) return <ExperimentNotFound />;
  const Icon = experiment.icon;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <Link to="/deneyler" className={backLink}>
        <ArrowLeft className="size-5" aria-hidden="true" />
        Tüm deneyler
      </Link>

      <header className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
        <span className="flex size-16 items-center justify-center rounded-3xl bg-success text-success-foreground">
          <Icon className="size-8" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">{experiment.title}</h1>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-sm font-semibold text-muted-foreground">
            <GradeBadge grade={experiment.grade} />
            <span>{experiment.unit}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-4" aria-hidden="true" />
              {experiment.duration}
            </span>
          </p>
        </div>
      </header>
      <p className="mt-4 max-w-2xl text-lg text-foreground">{experiment.summary}</p>
      <div className="mt-4">
        <FavoriteButton kind="deney" itemId={experiment.id} title={experiment.title} variant="full" />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <section aria-labelledby="malzemeler" className="rounded-3xl border-2 border-border bg-card p-4 shadow-card sm:p-6">
            <h2 id="malzemeler" className="flex items-center gap-2 text-xl font-extrabold">
              <Package className="size-5 text-warning-strong" aria-hidden="true" />
              Malzemeler
            </h2>
            <ul className="mt-3 flex flex-col gap-2">
              {experiment.materials.map((m) => (
                <li key={m} className="flex items-start gap-3 text-base">
                  <span className="mt-2 size-2.5 shrink-0 rounded-full bg-warning" aria-hidden="true" />
                  {m}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="yapilis" className="rounded-3xl border-2 border-border bg-card p-4 shadow-card sm:p-6">
            <h2 id="yapilis" className="flex items-center gap-2 text-xl font-extrabold">
              <ListChecks className="size-5 text-primary" aria-hidden="true" />
              Adım Adım Yapılışı
            </h2>
            <ol className="mt-3 flex flex-col gap-3">
              {experiment.steps.map((step, i) => (
                <li key={step} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-base leading-relaxed">
                  <span className="flex size-8 items-center justify-center rounded-full bg-primary font-display text-base font-extrabold text-primary-foreground">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 flex gap-2 rounded-2xl bg-warning-soft p-3 text-sm font-bold text-foreground">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-warning-strong" aria-hidden="true" />
              <span>Güvenlik: {experiment.safety}</span>
            </p>
          </section>
        </div>

        <div className="flex flex-col gap-5">
          <ExperimentLab key={experiment.id} experiment={experiment} />

          <section aria-labelledby="neden" className="rounded-3xl border-2 border-success bg-success-soft p-4 sm:p-6">
            <h2 id="neden" className="flex items-center gap-2 text-xl font-extrabold">
              <HelpCircle className="size-5 text-success-strong" aria-hidden="true" />
              Neden Böyle Oldu?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-foreground">{experiment.why}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
