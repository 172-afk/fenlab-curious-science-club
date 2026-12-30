import { createFileRoute, Link } from "@tanstack/react-router";
import { AccountNotice } from "@/components/ProgressPanel";
import { ArrowRight, Heart } from "lucide-react";
import { FavoriteButton } from "@/components/FavoriteButton";
import { GradeBadge } from "@/components/GradeFilter";
import { cartoons } from "@/data/cartoons";
import { experiments } from "@/data/experiments";
import { useFenlabStore } from "@/hooks/use-fenlab-store";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/favorilerim")({
  head: () => ({
    meta: seo("Favorilerim | FenLab", "Beğendiğin deney ve kavram karikatürlerine tek yerden ulaş."),
  }),
  component: FavoritesPage,
});

const openLink =
  "inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-primary px-5 text-base font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50";

function FavoritesPage() {
  const { isFavorite } = useFenlabStore();
  const favExperiments = experiments.filter((e) => isFavorite("deney", e.id));
  const favCartoons = cartoons.filter((c) => isFavorite("karikatur", c.id));
  const empty = favExperiments.length === 0 && favCartoons.length === 0;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <AccountNotice />
      <h1 className="flex items-center gap-3 text-3xl font-extrabold sm:text-4xl">
        <Heart className="size-8 fill-current text-warning" aria-hidden="true" />
        Favorilerim
      </h1>
      <p className="mt-2 text-lg text-muted-foreground">Beğendiğin deney ve karikatürler burada.</p>
      <p className="mt-3 rounded-2xl bg-warning-soft p-3 text-sm font-bold text-foreground">
        Giriş yaptıysan favorilerin hesabına kaydedilir. Giriş yapmadıysan sayfayı yenileyince silinir.
      </p>

      {empty && (
        <div className="mt-6 rounded-3xl bg-muted p-6 text-center">
          <p className="font-semibold text-muted-foreground">Henüz favorin yok. Kalp simgesine basarak ekleyebilirsin.</p>
          <Link to="/deneyler" className={`${openLink} mt-4`}>
            Deneylere Göz At
          </Link>
        </div>
      )}

      {favExperiments.length > 0 && (
        <section aria-labelledby="fav-deney" className="mt-8">
          <h2 id="fav-deney" className="text-2xl font-extrabold">
            Mini Deneyler
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {favExperiments.map((e) => (
              <li key={e.id} className="rounded-3xl border-2 border-border bg-card p-4 shadow-card">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                  <div className="min-w-0">
                    <h3 className="text-xl font-extrabold">{e.title}</h3>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                      <GradeBadge grade={e.grade} />
                      <span>{e.unit}</span>
                    </p>
                  </div>
                  <FavoriteButton kind="deney" itemId={e.id} title={e.title} />
                </div>
                <Link to="/deneyler/$deneyId" params={{ deneyId: e.id }} aria-label={`${e.title} deneyini aç`} className={`${openLink} mt-3 w-full sm:w-auto`}>
                  Deneyi Aç <ArrowRight className="size-5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {favCartoons.length > 0 && (
        <section aria-labelledby="fav-karikatur" className="mt-8">
          <h2 id="fav-karikatur" className="text-2xl font-extrabold">
            Kavram Karikatürleri
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {favCartoons.map((c) => (
              <li key={c.id} className="rounded-3xl border-2 border-border bg-card p-4 shadow-card">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                  <div className="min-w-0">
                    <h3 className="text-xl font-extrabold">{c.title}</h3>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                      <GradeBadge grade={c.grade} />
                      <span>{c.unit}</span>
                    </p>
                  </div>
                  <FavoriteButton kind="karikatur" itemId={c.id} title={c.title} />
                </div>
                <Link to="/karikaturler" hash={c.id} aria-label={`${c.title} karikatürünü aç`} className={`${openLink} mt-3 w-full sm:w-auto`}>
                  Karikatürü Aç <ArrowRight className="size-5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
