import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import { FavoriteButton } from "@/components/FavoriteButton";
import { GradeBadge } from "@/components/GradeFilter";
import { DoneChip } from "@/components/ProgressPanel";
import { useFenlabStore } from "@/hooks/use-fenlab-store";
import type { Experiment } from "@/data/experiments";

export function ExperimentCard({ experiment }: { experiment: Experiment }) {
  const Icon = experiment.icon;
  const done = useFenlabStore().isDone("deney", experiment.id);
  return (
    <article className="flex flex-col gap-3 rounded-3xl border-2 border-border bg-card p-4 shadow-card sm:p-5">
      <header className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-success text-success-foreground">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h3 className="text-xl font-extrabold leading-tight">{experiment.title}</h3>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <GradeBadge grade={experiment.grade} />
            <span>{experiment.unit}</span>
            {done && <DoneChip label="Tamamlandı" />}
          </p>
        </div>
        <FavoriteButton kind="deney" itemId={experiment.id} title={experiment.title} />
      </header>
      <p className="text-[15px] leading-relaxed text-foreground">{experiment.summary}</p>
      <p className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground">
        <Clock className="size-4" aria-hidden="true" />
        {experiment.duration} · {experiment.materials.length} malzeme
      </p>
      <Link
        to="/deneyler/$deneyId"
        params={{ deneyId: experiment.id }}
        aria-label={`${experiment.title} deneyini aç`}
        className="mt-auto inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-success px-6 text-base font-bold text-success-foreground transition-colors hover:bg-success/90 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        Deneyi Aç
        <ArrowRight className="size-5" aria-hidden="true" />
      </Link>
    </article>
  );
}
