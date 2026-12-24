import { CHARACTERS, type CharacterId } from "@/data/cartoons";
import { cn } from "@/lib/utils";

const TONE_VAR = { primary: "var(--primary)", success: "var(--success)", warning: "var(--warning)" } as const;

/** Üç öğrenci karakteri: aynı sevimli yüz, farklı renk ve saç. */
export function CharacterAvatar({ character, className }: { character: CharacterId; className?: string }) {
  const tone = TONE_VAR[CHARACTERS[character].tone];
  const hair = "var(--foreground)";
  return (
    <svg viewBox="0 0 64 64" className={cn("size-14 shrink-0", className)} aria-hidden="true">
      {character === "elif" && (
        <>
          <circle cx="13" cy="16" r="8" fill={hair} />
          <circle cx="51" cy="16" r="8" fill={hair} />
        </>
      )}
      {character === "zeynep" && <path d="M8 34C8 14 20 6 32 6s24 8 24 28v16h-8V30H16v20H8z" fill={hair} />}
      <circle cx="32" cy="35" r="23" fill={tone} />
      {character === "elif" && <path d="M10 30C12 16 22 10 32 10s20 6 22 20c-8-2-14-6-18-11-4 6-14 10-26 11z" fill={hair} />}
      {character === "can" && (
        <path d="M11 27l3-13 7 6 4-10 7 8 6-9 5 10 7-5 3 13c-6-5-13-7-21-7s-15 2-21 7z" fill={hair} />
      )}
      {character === "zeynep" && (
        <>
          <path d="M10 30c3-13 12-19 22-19s19 6 22 19c-10-1-16-4-22-10-6 6-12 9-22 10z" fill={hair} />
          <rect x="12" y="13" width="40" height="5" rx="2.5" fill="var(--primary)" transform="rotate(-4 32 15)" />
        </>
      )}
      <circle cx="24" cy="38" r="5" fill="var(--background)" />
      <circle cx="40" cy="38" r="5" fill="var(--background)" />
      <circle cx="25" cy="39" r="2.4" fill={hair} />
      <circle cx="41" cy="39" r="2.4" fill={hair} />
      <path d="M25 48c4 4 10 4 14 0" fill="none" stroke={hair} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
