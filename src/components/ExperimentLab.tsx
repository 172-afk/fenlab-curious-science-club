import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { ExperimentVisual } from "@/components/ExperimentVisual";
import { Slider } from "@/components/ui/slider";
import type { Experiment } from "@/data/experiments";

export function ExperimentLab({ experiment }: { experiment: Experiment }) {
  const { slider } = experiment;
  const [value, setValue] = useState(slider.initial);
  const result = experiment.simulate(value);

  return (
    <section aria-labelledby="lab-title" className="rounded-3xl border-2 border-primary bg-card p-4 shadow-card sm:p-6">
      <h2 id="lab-title" className="flex items-center gap-2 text-xl font-extrabold">
        <SlidersHorizontal className="size-5 text-primary" aria-hidden="true" />
        Sanal Gözlem
      </h2>
      <div className="mt-3 rounded-2xl bg-primary-soft p-2">
        <ExperimentVisual kind={experiment.visual} value={value} level={result.level} />
      </div>

      <div className="mt-5 flex items-baseline justify-between gap-3">
        <span className="text-base font-bold">{slider.label}</span>
        <span className="shrink-0 font-display text-2xl font-extrabold text-primary">
          {value} {slider.unit}
        </span>
      </div>
      <Slider
        className="mt-3 py-2"
        thumbLabel={slider.label}
        min={slider.min}
        max={slider.max}
        step={slider.step}
        value={[value]}
        onValueChange={(v) => setValue(v[0] ?? slider.initial)}
      />
      <div className="mt-1 flex justify-between text-xs font-semibold text-muted-foreground">
        <span>
          {slider.min} {slider.unit}
        </span>
        <span>
          {slider.max} {slider.unit}
        </span>
      </div>

      <div className="mt-5 rounded-2xl bg-success-soft p-4" aria-live="polite">
        <p className="text-sm font-bold text-success-strong">{result.label}</p>
        <p data-testid="sim-value" className="font-display text-3xl font-extrabold text-foreground">
          {result.value}
        </p>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-card">
          <div className="h-full rounded-full bg-success transition-all duration-300" style={{ width: `${Math.round(result.level * 100)}%` }} />
        </div>
        <p className="mt-3 text-[15px] font-semibold leading-snug text-foreground">{result.message}</p>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">{experiment.simNote}</p>
    </section>
  );
}
