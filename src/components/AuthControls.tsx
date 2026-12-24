import { useState } from "react";
import { useLocation, useRouter } from "@tanstack/react-router";
import { ManageAccountButton, SignInButton, SignOutButton, SignUpButton } from "@lovable.dev/lovable-auth-js";
import { LogOut, UserRound, UserRoundCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { lovable } from "@/integrations/lovable-client";

const ERROR_ROUTE = "/giris-hatasi";

export function AuthControls() {
  const router = useRouter();
  const pathname = useLocation({ select: (l) => l.pathname });
  const { data: session } = lovable.auth.useSession();
  const [error, setError] = useState<string | null>(null);
  const callbackURL = pathname === ERROR_ROUTE ? "/" : pathname;
  const refresh = () => {
    void router.invalidate();
  };
  const onError = (e: Error) => setError(e.message);

  const errorNote = error ? (
    <p role="alert" className="absolute right-4 top-full mt-1 max-w-xs rounded-xl bg-destructive-soft px-3 py-2 text-sm font-semibold text-destructive shadow-md">
      {error}
    </p>
  ) : null;

  if (!session) {
    return (
      <div className="flex items-center gap-2">
        <SignInButton
          client={lovable.auth}
          callbackURL={callbackURL}
          errorCallbackURL={ERROR_ROUTE}
          locale="tr"
          onSignedIn={refresh}
          onError={onError}
        >
          <Button variant="outline" className="h-11 border-2 px-3 text-[15px] sm:px-4">
            Giriş Yap
          </Button>
        </SignInButton>
        <SignUpButton
          client={lovable.auth}
          callbackURL={callbackURL}
          errorCallbackURL={ERROR_ROUTE}
          locale="tr"
          onSignedIn={refresh}
          onError={onError}
        >
          <Button className="h-11 px-3 text-[15px] sm:px-4">Kayıt Ol</Button>
        </SignUpButton>
        {errorNote}
      </div>
    );
  }

  const { user } = session;
  const label = user.name ?? user.email ?? "Öğrenci";
  return (
    <div className="flex items-center">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" className="h-11 max-w-48 border-2 px-2 text-[15px] sm:px-3" aria-label={`Hesap: ${label}`}>
            {user.image ? (
              <img src={user.image} alt="" className="size-7 rounded-full object-cover" />
            ) : (
              <span className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <UserRound aria-hidden="true" />
              </span>
            )}
            <span className="hidden truncate sm:inline">{label}</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="flex w-64 flex-col gap-2 rounded-2xl">
          <p className="truncate px-1 text-sm font-bold">{label}</p>
          <ManageAccountButton client={lovable.auth} locale="tr" onError={onError}>
            <Button variant="outline" size="xl" className="w-full justify-start">
              <UserRoundCog />
              Hesabım
            </Button>
          </ManageAccountButton>
          <SignOutButton client={lovable.auth} callbackURL="/" onSignedOut={refresh} onError={onError}>
            <Button variant="outline" size="xl" className="w-full justify-start">
              <LogOut />
              Çıkış Yap
            </Button>
          </SignOutButton>
        </PopoverContent>
      </Popover>
      {errorNote}
    </div>
  );
}
