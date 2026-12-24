import { createFileRoute } from "@tanstack/react-router";
import { CartoonCard } from "@/components/CartoonCard";
import { GradeFilter } from "@/components/GradeFilter";
import { cartoons } from "@/data/cartoons";
import { parseGrade, type Grade } from "@/data/types";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/karikaturler")({
  validateSearch: (search: Record<string, unknown>): { sinif?: Grade } => {
    const sinif = parseGrade(search["sinif"]);
    return sinif ? { sinif } : {};
  },
  head: () => ({
    meta: seo(
      "Kavram Karikatürleri | FenLab",
      "Işığın kırılması, basınç, fotosentez, elektrik devreleri ve daha fazlası: üç öğrenciden hangisi doğru söylüyor?",
    ),
  }),
  component: CartoonsPage,
});

function CartoonsPage() {
  const { sinif } = Route.useSearch();
  const list = sinif ? cartoons.filter((c) => c.grade === sinif) : cartoons;
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Kavram Karikatürleri</h1>
      <p className="mt-2 max-w-2xl text-lg text-muted-foreground">
        Üç arkadaşı dinle, doğru söyleyeni seç ve “Kontrol Et”e bas.
      </p>
      <div className="mt-5">
        <GradeFilter to="/karikaturler" value={sinif} />
      </div>
      {list.length > 0 ? (
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {list.map((c) => (
            <CartoonCard key={c.id} cartoon={c} />
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-2xl bg-muted p-5 font-semibold text-muted-foreground">
          Bu sınıf için henüz karikatür yok. Yakında eklenecek!
        </p>
      )}
    </div>
  );
}
