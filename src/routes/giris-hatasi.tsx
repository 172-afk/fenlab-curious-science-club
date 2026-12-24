import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { SignInButton } from "@lovable.dev/lovable-auth-js";
import { TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { lovable } from "@/integrations/lovable-client";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/giris-hatasi")({
  validateSearch: (search: Record<string, unknown>): { error?: string; error_description?: string } => {
    const error = search["error"];
    const description = search["error_description"];
    return {
      ...(typeof error === "string" ? { error } : {}),
      ...(typeof description === "string" ? { error_description: description } : {}),
    };
  },
  head: () => ({
    meta: [...seo("Giriş tamamlanamadı | FenLab", "Giriş işlemi tamamlanamadı."), { name: "robots", content: "noindex" }],
  }),
  component: SignInErrorPage,
});

function SignInErrorPage() {
  const { error, error_description } = Route.useSearch();
  const router = useRouter();
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <TriangleAlert className="mx-auto size-12 text-warning-strong" aria-hidden="true" />
      <h1 className="mt-4 text-3xl font-extrabold">Giriş tamamlanamadı</h1>
      <p className="mt-2 text-lg text-muted-foreground">
        {error === "access_denied"
          ? "Bu hesapla giriş yapılmasına izin verilmiyor."
          : "Bir sorun oldu ve giriş yapılamadı. Lütfen tekrar dene."}
      </p>
      {error_description && <p className="mt-2 text-base text-foreground">{error_description}</p>}
      <div className="mt-6 flex flex-col items-center gap-3">
        <SignInButton
          client={lovable.auth}
          callbackURL="/"
          errorCallbackURL="/giris-hatasi"
          locale="tr"
          onSignedIn={() => {
            void router.invalidate();
          }}
        >
          <Button size="xl">Tekrar Giriş Yap</Button>
        </SignInButton>
        <Link to="/" className="text-base font-extrabold text-primary hover:underline">
          Ana sayfaya dön
        </Link>
      </div>
    </div>
  );
}
