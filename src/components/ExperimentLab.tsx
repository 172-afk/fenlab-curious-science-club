import { useState } from "react";
import { CheckCircle2, HelpCircle, SlidersHorizontal, XCircle } from "lucide-react";
import { ExperimentVisual } from "@/components/ExperimentVisual";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import type { Experiment } from "@/data/experiments";
import { useFenlabStore } from "@/hooks/use-fenlab-store";
import { cn } from "@/lib/utils";

export function ExperimentLab({ experiment }: { experiment: Experiment }) {
  const { slider, prediction } = experiment;
  const { markDone } = useFenlabStore();
  const [value, setValue] = useState(slider.initial);
  const [pick, setPick] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const [compared, setCompared] = useState(false);
  const result = experiment.simulate(value);
  const guessed = pick !== null && pick === prediction.correctIndex;

  return (
    <section aria-labelledby="lab-title" className="rounded-3xl border-2 border-primary bg-card p-4 shadow-card sm:p-6">
      <h2 id="lab-title" className="flex items-center gap-2 text-xl font-extrabold">
        <SlidersHorizontal className="size-5 text-primary" aria-hidden="true" />
        Sanal Gözlem
      </h2>

      <div className="mt-3 rounded-2xl border-2 border-warning bg-warning-soft p-4">
        <p className="flex items-center gap-2 text-sm font-extrabold text-warning-strong">
          <HelpCircle className="size-4" aria-hidden="true" />
          Önce tahmin et
        </p>
        <p className="mt-1 font-display text-lg font-extrabold text-foreground">{prediction.question}</p>
        {!saved ? (
          <>
            <div role="radiogroup" aria-label="Tahminin" className="mt-3 flex flex-col gap-2">
              {prediction.options.map((option, i) => (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={pick === i}
                  onClick={() => setPick(i)}
                  className={cn(
                    "min-h-12 cursor-pointer rounded-2xl border-2 bg-card px-4 py-2 text-left text-base font-bold transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50",
                    pick === i ? "border-primary bg-primary-soft" : "border-border hover:border-primary",
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
            <Button size="xl" className="mt-3 w-full" disabled={pick === null} onClick={() => setSaved(true)}>
              Tahminimi Kaydet
            </Button>
          </>
        ) : (
          <p className="mt-2 text-base font-bold text-foreground">Tahminin: {pick === null ? "" : prediction.options[pick]}</p>
        )}
      </div>

      <div className="mt-4 rounded-2xl bg-primary-soft p-2">
        <ExperimentVisual kind={experiment.visual} value={value} level={result.level} />
      </div>

      {!saved ? (
        <p className="mt-4 rounded-2xl bg-muted p-4 text-[15px] font-semibold text-muted-foreground">
          Tahminini kaydedince kaydırıcı açılır ve sonucu kendin gözlemlersin.
        </p>
      ) : (
        <>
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

          {!compared ? (
            <Button
              size="xl"
              variant="success"
              className="mt-4 w-full"
              onClick={() => {
                setCompared(true);
                markDone("deney", experiment.id, guessed);
              }}
            >
              Tahminimi Karşılaştır
            </Button>
          ) : (
            <div
              role="status"
              className={cn("animate-pop mt-4 rounded-2xl border-2 p-4", guessed ? "border-success bg-success-soft" : "border-warning bg-warning-soft")}
            >
              <p className="flex items-center gap-2 font-display text-lg font-extrabold text-foreground">
                {guessed ? (
                  <CheckCircle2 className="size-6 text-success-strong" aria-hidden="true" />
                ) : (
                  <XCircle className="size-6 text-warning-strong" aria-hidden="true" />
                )}
                {guessed ? "Tahminin tuttu!" : "Tahminin tutmadı, ama artık biliyorsun."}
              </p>
              <p className="mt-2 text-[15px] font-semibold leading-relaxed text-foreground">{prediction.result}</p>
              <p className="mt-2 text-sm font-bold text-success-strong">Deney tamamlandı.</p>
            </div>
          )}
        </>
      )}
      <p className="mt-3 text-xs text-muted-foreground">{experiment.simNote}</p>
    </section>
  );
}
