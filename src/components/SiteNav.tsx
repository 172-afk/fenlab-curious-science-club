import { Link } from "@tanstack/react-router";
import { FlaskConical, Heart, Home, MessagesSquare, NotebookPen } from "lucide-react";
import { AuthControls } from "@/components/AuthControls";
import { Logo } from "@/components/Logo";

const NAV = [
  { to: "/", label: "Ana Sayfa", short: "Ana Sayfa", icon: Home, exact: true },
  { to: "/karikaturler", label: "Kavram Karikatürleri", short: "Karikatür", icon: MessagesSquare, exact: false },
  { to: "/deneyler", label: "Mini Deneyler", short: "Deneyler", icon: FlaskConical, exact: false },
  { to: "/not-defterim", label: "Not Defterim", short: "Notlar", icon: NotebookPen, exact: false },
  { to: "/favorilerim", label: "Favorilerim", short: "Favoriler", icon: Heart, exact: false },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-border bg-background/95 backdrop-blur-sm">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link to="/" aria-label="FenLab ana sayfa" className="shrink-0 rounded-xl focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50">
          <Logo />
        </Link>
        <nav aria-label="Ana menü" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.exact, includeSearch: false }}
                  className="inline-flex h-11 items-center rounded-xl px-3 text-[15px] font-bold text-foreground transition-colors hover:bg-primary-soft hover:text-primary focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50"
                  activeProps={{ className: "bg-primary-soft text-primary" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <AuthControls />
      </div>
    </header>
  );
}

/** Telefon ve tablette alt sekme çubuğu. */
export function BottomNav() {
  return (
    <nav aria-label="Alt menü" className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm xl:hidden">
      <ul className="mx-auto grid max-w-xl grid-cols-5">
        {NAV.map((item) => (
          <li key={item.to}>
            <Link
              to={item.to}
              aria-label={item.label}
              activeOptions={{ exact: item.exact, includeSearch: false }}
              className="flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-extrabold text-muted-foreground focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50"
              activeProps={{ className: "text-primary" }}
            >
              <item.icon className="size-6" aria-hidden="true" />
              {item.short}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
