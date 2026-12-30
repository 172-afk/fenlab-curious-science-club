import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Atom, FlaskConical, MessagesSquare, Sparkles } from "lucide-react";
import { CartoonCard } from "@/components/CartoonCard";
import { CharacterAvatar } from "@/components/CharacterAvatar";
import { ExperimentCard } from "@/components/ExperimentCard";
import { GradeFilter } from "@/components/GradeFilter";
import { ProgressPanel } from "@/components/ProgressPanel";
import { cartoons } from "@/data/cartoons";
import { experiments } from "@/data/experiments";
import { parseListSearch, type ListSearch } from "@/data/filter";
import { useRememberedGrade } from "@/hooks/use-fenlab-store";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): ListSearch => parseListSearch(search),
  head: () => ({
    meta: seo(
      "FenLab | Kavram Karikatürleri ve Mini Deney Laboratuvarı",
      "5, 6, 7 ve 8. sınıflar için etkileşimli kavram karikatürleri ve evde yapılabilen güvenli mini fen deneyleri.",
    ),
  }),
  component: Index,
});

const linkBase =
  "inline-flex h-14 items-center justify-center gap-2 rounded-2xl px-6 text-lg font-extrabold transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50";

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  useRememberedGrade(search.sinif, (g) => {
    void navigate({ to: ".", search: (prev) => ({ ...prev, sinif: g }), replace: true, resetScroll: false });
  });
  const sinif = search.sinif;
  const shownCartoons = sinif ? cartoons.filter((c) => c.grade === sinif) : cartoons.slice(0, 2);
  const shownExperiments = sinif ? experiments.filter((e) => e.grade === sinif) : experiments.slice(0, 3);

  return (
    <>
      <section className="bg-dots border-b-2 border-border bg-primary-soft">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:py-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-warning px-4 py-1.5 text-sm font-extrabold text-warning-foreground">
              <Sparkles className="size-4" aria-hidden="true" />
              5, 6, 7 ve 8. sınıflar için
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
              Merak et, tahmin et, <span className="text-primary">dene!</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-foreground">
              Kim haklı? Karikatürdeki arkadaşlarını dinle, doğru söyleyeni bul. Sonra mini deneylerle kendi
              gözlerinle gör.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link to="/karikaturler" className={`${linkBase} bg-primary text-primary-foreground shadow-pop hover:bg-primary/90`}>
                <MessagesSquare className="size-5" aria-hidden="true" />
                Karikatürleri Çöz
              </Link>
              <Link to="/deneyler" className={`${linkBase} bg-success text-success-foreground hover:bg-success/90`}>
                <FlaskConical className="size-5" aria-hidden="true" />
                Deney Yap
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm" aria-hidden="true">
            <Atom className="animate-float absolute -right-1 -top-6 size-12 text-warning-strong" />
            <div className="flex flex-col gap-3">
              <div className="flex items-end gap-2">
                <CharacterAvatar character="elif" />
                <p className="mb-3 rounded-2xl rounded-bl-sm border-2 border-border bg-card px-4 py-3 text-[15px] font-bold shadow-card">
                  Bence buz elimize soğukluk veriyor!
                </p>
              </div>
              <div className="flex flex-row-reverse items-end gap-2">
                <CharacterAvatar character="can" />
                <p className="mb-3 rounded-2xl rounded-br-sm border-2 border-border bg-card px-4 py-3 text-[15px] font-bold shadow-card">
                  Hayır, ısı elimizden buza geçiyor.
                </p>
              </div>
              <div className="flex items-end gap-2">
                <CharacterAvatar character="zeynep" />
                <p className="mb-3 rounded-2xl rounded-bl-sm border-2 border-primary bg-primary px-4 py-3 text-[15px] font-bold text-primary-foreground shadow-card">
                  Sence kim haklı?
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="text-2xl font-extrabold">Sınıfını seç</h2>
        <div className="mt-3">
          <GradeFilter to="/" value={search} />
        </div>

        <div className="mt-8">
          <ProgressPanel />
        </div>

        <section aria-labelledby="one-cikan-karikatur" className="mt-8">
          <div className="flex items-end justify-between gap-3">
            <h2 id="one-cikan-karikatur" className="text-2xl font-extrabold">
              {sinif ? `${sinif}. Sınıf Karikatürleri` : "Öne Çıkan Karikatürler"}
            </h2>
            <Link to="/karikaturler" search={sinif ? { sinif } : {}} className="inline-flex shrink-0 items-center gap-1 text-base font-extrabold text-primary hover:underline">
              Tümü <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          {shownCartoons.length > 0 ? (
            <div className="mt-4 grid gap-5 lg:grid-cols-2">
              {shownCartoons.map((c) => (
                <CartoonCard key={c.id} cartoon={c} />
              ))}
            </div>
          ) : (
            <p className="mt-4 rounded-2xl bg-muted p-5 font-semibold text-muted-foreground">
              Bu sınıf için henüz karikatür yok. Yakında eklenecek!
            </p>
          )}
        </section>

        <section aria-labelledby="one-cikan-deney" className="mt-10">
          <div className="flex items-end justify-between gap-3">
            <h2 id="one-cikan-deney" className="text-2xl font-extrabold">
              {sinif ? `${sinif}. Sınıf Deneyleri` : "Öne Çıkan Deneyler"}
            </h2>
            <Link to="/deneyler" search={sinif ? { sinif } : {}} className="inline-flex shrink-0 items-center gap-1 text-base font-extrabold text-primary hover:underline">
              Tümü <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          {shownExperiments.length > 0 ? (
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {shownExperiments.map((e) => (
                <ExperimentCard key={e.id} experiment={e} />
              ))}
            </div>
          ) : (
            <p className="mt-4 rounded-2xl bg-muted p-5 font-semibold text-muted-foreground">
              Bu sınıf için henüz deney yok. Yakında eklenecek!
            </p>
          )}
        </section>
      </div>
    </>
  );
}
