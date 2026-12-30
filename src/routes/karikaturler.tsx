import { createFileRoute } from "@tanstack/react-router";
import { CartoonCard } from "@/components/CartoonCard";
import { Link } from "@tanstack/react-router";
import { FilterBar } from "@/components/GradeFilter";
import { cartoons } from "@/data/cartoons";
import { matchesFilter, parseListSearch, type ListSearch } from "@/data/filter";
import { useRememberedGrade } from "@/hooks/use-fenlab-store";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/karikaturler")({
  validateSearch: (search: Record<string, unknown>): ListSearch => parseListSearch(search),
  head: () => ({
    meta: seo(
      "Kavram Karikatürleri | FenLab",
      "Işığın kırılması, basınç, fotosentez, elektrik devreleri ve daha fazlası: üç öğrenciden hangisi doğru söylüyor?",
    ),
  }),
  component: CartoonsPage,
});

function CartoonsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  useRememberedGrade(search.sinif, (g) => {
    void navigate({ to: ".", search: (prev) => ({ ...prev, sinif: g }), replace: true, resetScroll: false });
  });
  const list = cartoons.filter((c) =>
    matchesFilter({ grade: c.grade, area: c.area, text: [c.title, c.unit, c.question, c.scene] }, search),
  );
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Kavram Karikatürleri</h1>
      <p className="mt-2 max-w-2xl text-lg text-muted-foreground">
        Üç arkadaşı dinle, doğru söyleyeni seç ve “Kontrol Et”e bas.
      </p>
      <div className="mt-5">
        <FilterBar to="/karikaturler" value={search} placeholder="Karikatür ara: ör. basınç, ışık" />
      </div>
      {list.length > 0 ? (
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {list.map((c) => (
            <CartoonCard key={c.id} cartoon={c} />
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-2xl bg-muted p-5 font-semibold text-muted-foreground">
          Aradığın ölçütlere uyan karikatür bulunamadı.{" "}
          <Link to="." search={{}} className="font-extrabold text-primary underline">
            Filtreleri temizle
          </Link>
        </p>
      )}
    </div>
  );
}
