import { CheckCircle2, Lock } from "lucide-react";
import { BADGES, summarizeProgress } from "@/data/badges";
import { cartoons } from "@/data/cartoons";
import { experiments } from "@/data/experiments";
import { useFenlabStore } from "@/hooks/use-fenlab-store";
import { cn } from "@/lib/utils";

export function DoneChip({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2.5 py-0.5 text-xs font-extrabold text-success-strong">
      <CheckCircle2 className="size-3.5" aria-hidden="true" />
      {label}
    </span>
  );
}

function Bar({ label, done, total, tone }: { label: string; done: number; total: number; tone: "primary" | "success" }) {
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;
  return (
    <div>
      <p className="flex items-baseline justify-between gap-3 text-base font-bold">
        <span>{label}</span>
        <span className="shrink-0 font-display text-lg font-extrabold">
          {done} / {total}
        </span>
      </p>
      <div className="mt-2 h-4 overflow-hidden rounded-full bg-muted" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}>
        <div className={cn("h-full rounded-full transition-all duration-500", tone === "primary" ? "bg-primary" : "bg-success")} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

/** Çözülen karikatürler, tamamlanan deneyler ve kazanılan rozetler. */
export function ProgressPanel() {
  const { progress, signedIn } = useFenlabStore();
  const summary = summarizeProgress(
    progress,
    cartoons.map((c) => c.id),
    experiments.map((e) => e.id),
  );
  return (
    <section aria-labelledby="ilerleme" className="rounded-3xl border-2 border-border bg-card p-4 shadow-card sm:p-6">
      <h2 id="ilerleme" className="text-2xl font-extrabold">
        İlerlemen
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Bar label="Çözülen karikatürler" done={summary.cartoonsDone} total={summary.cartoonsTotal} tone="primary" />
        <Bar label="Tamamlanan deneyler" done={summary.experimentsDone} total={summary.experimentsTotal} tone="success" />
      </div>
      <h3 className="mt-6 text-lg font-extrabold">Rozetlerin</h3>
      <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {BADGES.map((badge) => {
          const earned = badge.earned(summary);
          const Icon = earned ? badge.icon : Lock;
          return (
            <li
              key={badge.id}
              data-earned={earned}
              className={cn(
                "flex flex-col items-center gap-1 rounded-2xl border-2 p-3 text-center",
                earned ? "border-warning bg-warning-soft" : "border-border bg-muted",
              )}
            >
              <span
                className={cn(
                  "flex size-12 items-center justify-center rounded-full",
                  earned ? "bg-warning text-warning-foreground" : "bg-card text-muted-foreground",
                )}
              >
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <span className="text-sm font-extrabold leading-tight">{badge.title}</span>
              <span className="text-xs leading-snug text-muted-foreground">{earned ? "Kazandın!" : badge.description}</span>
            </li>
          );
        })}
      </ul>
      {!signedIn && (
        <p className="mt-4 text-sm font-semibold text-muted-foreground">
          Giriş yaparsan ilerlemen ve rozetlerin hesabına kaydedilir.
        </p>
      )}
    </section>
  );
}

/** Not Defterim ve Favorilerim sayfalarında kayıt durumunu söyler. */
export function AccountNotice() {
  const { signedIn, loading, loadError } = useFenlabStore();
  const text = !signedIn
    ? "Giriş yapmadın: eklediklerin sayfayı kapatınca silinir. Kalıcı olması için giriş yap."
    : loadError
      ? "Kayıtların yüklenemedi. Sayfayı yenileyip tekrar dene."
      : loading
        ? "Kayıtların yükleniyor…"
        : null;
  if (!text) return null;
  return (
    <p role="status" className="mb-4 rounded-2xl bg-warning-soft p-3 text-sm font-bold text-foreground">
      {text}
    </p>
  );
}
