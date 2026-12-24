import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-10", className)} aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="var(--primary)" />
      <path
        d="M26 12h12M28 12v14L16 46a5 5 0 0 0 4.3 7.5h23.4A5 5 0 0 0 48 46L36 26V12"
        fill="none"
        stroke="var(--primary-foreground)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M22.5 40h19l5 8.3a2.4 2.4 0 0 1-2 3.7H19.5a2.4 2.4 0 0 1-2-3.7z" fill="var(--success)" />
      <circle cx="29" cy="45" r="2.2" fill="var(--primary-foreground)" />
      <circle cx="36.5" cy="47.5" r="1.6" fill="var(--primary-foreground)" />
      <circle cx="44" cy="17" r="4" fill="var(--warning)" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <LogoMark />
      <span className="font-display text-2xl font-extrabold leading-none tracking-tight text-foreground">
        Fen<span className="text-primary">Lab</span>
      </span>
    </span>
  );
}
