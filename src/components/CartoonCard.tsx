import { useState } from "react";
import { CheckCircle2, RotateCcw, XCircle, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CharacterAvatar } from "@/components/CharacterAvatar";
import { FavoriteButton } from "@/components/FavoriteButton";
import { GradeBadge } from "@/components/GradeFilter";
import { CHARACTERS, type Cartoon } from "@/data/cartoons";
import { cn } from "@/lib/utils";

export function CartoonCard({ cartoon }: { cartoon: Cartoon }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const Icon = cartoon.icon;
  const chosen = selected === null ? undefined : cartoon.options[selected];
  const right = cartoon.options.find((o) => o.correct);
  const isRight = checked && chosen?.correct === true;

  return (
    <article
      id={cartoon.id}
      className="flex scroll-mt-24 flex-col gap-4 rounded-3xl border-2 border-border bg-card p-4 shadow-card sm:p-6"
    >
      <header className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h3 className="text-xl font-extrabold leading-tight">{cartoon.title}</h3>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <GradeBadge grade={cartoon.grade} />
            <span>{cartoon.unit}</span>
          </p>
        </div>
        <FavoriteButton kind="karikatur" itemId={cartoon.id} title={cartoon.title} />
      </header>

      <div className="rounded-2xl bg-primary-soft p-4">
        <p className="text-sm text-foreground">{cartoon.scene}</p>
        <p className="mt-1 font-display text-lg font-extrabold text-secondary-foreground">{cartoon.question}</p>
      </div>

      <div role="radiogroup" aria-label={`${cartoon.title}: hangi karakter doğru söylüyor?`} className="flex flex-col gap-3">
        {cartoon.options.map((option, i) => {
          const who = CHARACTERS[option.character];
          const isSelected = selected === i;
          const showRight = checked && option.correct;
          const showWrong = checked && isSelected && !option.correct;
          return (
            <button
              key={option.character}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={checked}
              onClick={() => setSelected(i)}
              className={cn(
                "group flex items-end gap-2 text-left focus-visible:outline-hidden",
                i === 1 && "flex-row-reverse",
                !checked && "cursor-pointer",
              )}
            >
              <span className="flex w-14 shrink-0 flex-col items-center">
                <CharacterAvatar character={option.character} />
                <span className="text-xs font-extrabold">{who.name}</span>
              </span>
              <span
                className={cn(
                  "relative mb-5 min-w-0 flex-1 rounded-2xl border-2 bg-card px-4 py-3 text-[15px] font-semibold leading-snug transition-colors group-focus-visible:ring-3 group-focus-visible:ring-ring/50",
                  i === 1 ? "rounded-br-sm" : "rounded-bl-sm",
                  !checked && !isSelected && "border-border group-hover:border-primary",
                  !checked && isSelected && "border-primary bg-primary-soft",
                  checked && !showRight && !showWrong && "border-border opacity-60",
                  showRight && "border-success bg-success-soft",
                  showWrong && "border-destructive bg-destructive-soft",
                )}
              >
                {option.text}
                {showRight && (
                  <CheckCircle2 className="absolute -right-2 -top-2 size-6 rounded-full bg-card text-success-strong" aria-label="Doğru" />
                )}
                {showWrong && (
                  <XCircle className="absolute -right-2 -top-2 size-6 rounded-full bg-card text-destructive" aria-label="Yanlış" />
                )}
              </span>
            </button>
          );
        })}
      </div>

      {!checked ? (
        <Button size="xl" disabled={selected === null} onClick={() => setChecked(true)} className="w-full">
          Kontrol Et
        </Button>
      ) : (
        <div
          role="status"
          className={cn(
            "animate-pop rounded-2xl border-2 p-4",
            isRight ? "border-success bg-success-soft" : "border-destructive bg-destructive-soft",
          )}
        >
          <p className={cn("flex items-center gap-2 font-display text-lg font-extrabold", isRight ? "text-success-strong" : "text-destructive")}>
            {isRight ? <CheckCircle2 className="size-6" aria-hidden="true" /> : <XCircle className="size-6" aria-hidden="true" />}
            {isRight
              ? `Doğru! ${chosen ? CHARACTERS[chosen.character].name : ""} haklı.`
              : `Yanlış. Doğru söyleyen: ${right ? CHARACTERS[right.character].name : ""}.`}
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-foreground">{cartoon.explanation}</p>
          <p className="mt-3 flex gap-2 rounded-xl bg-card p-3 text-sm font-semibold text-foreground">
            <Lightbulb className="mt-0.5 size-4 shrink-0 text-warning-strong" aria-hidden="true" />
            <span>{cartoon.misconception}</span>
          </p>
          <Button
            size="xl"
            variant="outline"
            className="mt-4 w-full"
            onClick={() => {
              setChecked(false);
              setSelected(null);
            }}
          >
            <RotateCcw />
            Tekrar Dene
          </Button>
        </div>
      )}
    </article>
  );
}
