import type { SceneKind } from "@/data/cartoons";

const P = "var(--primary)";
const S = "var(--success)";
const W = "var(--warning)";
const F = "var(--foreground)";
const WATER = "color-mix(in oklab, var(--primary) 22%, transparent)";

const LABELS: Record<SceneKind, string> = {
  kalem: "Su dolu bardakta kırık görünen kalem",
  sise: "Üç deliğinden su fışkıran şişe",
  bitki: "Gündüz ve gece saksıdaki bitki",
  devre: "Bir pil ve iki ampulden oluşan devre",
  buz: "Avuçta tutulan buz küpü",
  ay: "Güneş, Dünya ve çevresinde dolanan Ay",
};

/** Karikatürün konusunu anlatan küçük çizim. */
export function CartoonScene({ kind }: { kind: SceneKind }) {
  return (
    <svg viewBox="0 0 240 110" className="h-28 w-full" role="img" aria-label={LABELS[kind]} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {kind === "kalem" && (
        <>
          <rect x="85" y="48" width="70" height="52" fill={WATER} />
          <path d="M85 18v82h70V18" stroke={F} strokeWidth="3" />
          <path d="M85 48h70" stroke={P} strokeWidth="2" strokeDasharray="5 4" />
          <path d="M150 6l-22 42" stroke={W} strokeWidth="7" />
          <path d="M116 48l-14 46" stroke={W} strokeWidth="7" />
        </>
      )}
      {kind === "sise" && (
        <>
          <rect x="52" y="24" width="40" height="76" rx="4" fill={WATER} />
          <path d="M62 8h20v10l10 8v74H52V26l10-8z" stroke={F} strokeWidth="3" />
          <path d="M92 40q22 0 30 60" stroke={P} strokeWidth="3" />
          <path d="M92 62q44 0 62 38" stroke={P} strokeWidth="3" />
          <path d="M92 84q70 0 108 16" stroke={P} strokeWidth="3" />
          <path d="M40 102h180" stroke={F} strokeWidth="3" />
        </>
      )}
      {kind === "bitki" && (
        <>
          <rect x="120" y="0" width="120" height="110" fill={F} opacity="0.12" />
          <circle cx="36" cy="26" r="13" fill={W} />
          <path d="M36 4v5M36 43v5M14 26h5M53 26h5M20 10l4 4M48 38l4 4M52 10l-4 4M24 38l-4 4" stroke={W} strokeWidth="3" />
          <path d="M212 16a14 14 0 1 0 10 24a12 12 0 0 1-10-24z" fill={F} />
          <path d="M104 82h32l-5 22h-22z" fill={W} stroke={F} strokeWidth="3" />
          <path d="M120 82V38" stroke={S} strokeWidth="4" />
          <path d="M120 60q-26-4-28-24q24 0 28 24zM120 50q24-6 26-26q-24 2-26 26z" fill={S} />
        </>
      )}
      {kind === "devre" && (
        <>
          <path d="M40 26h160v62H40z" stroke={F} strokeWidth="3" />
          <rect x="98" y="76" width="44" height="24" rx="4" fill={S} stroke={F} strokeWidth="3" />
          <path d="M110 88h8M126 88h8M130 84v8" stroke={F} strokeWidth="2.5" />
          <circle cx="86" cy="26" r="14" fill={W} stroke={F} strokeWidth="3" />
          <circle cx="154" cy="26" r="14" fill={W} stroke={F} strokeWidth="3" />
          <path d="M80 30l6-8l6 8M148 30l6-8l6 8" stroke={F} strokeWidth="2.5" />
        </>
      )}
      {kind === "buz" && (
        <>
          <path d="M40 78q0-14 16-14h110q18 0 18 14v10q0 14-18 14H56q-16 0-16-14z" fill={W} opacity="0.45" stroke={F} strokeWidth="3" />
          <rect x="96" y="22" width="44" height="42" rx="6" fill={WATER} stroke={P} strokeWidth="3" />
          <path d="M106 34l10 10M124 32l6 6" stroke={P} strokeWidth="2.5" />
          <path d="M70 60V34m0 0l-7 8m7-8l7 8M168 34v26m0 0l-7-8m7 8l7-8" stroke={F} strokeWidth="3" />
          <text x="70" y="24" textAnchor="middle" fontSize="15" fontWeight="800" fill={F}>?</text>
          <text x="168" y="24" textAnchor="middle" fontSize="15" fontWeight="800" fill={F}>?</text>
        </>
      )}
      {kind === "ay" && (
        <>
          <circle cx="22" cy="55" r="16" fill={W} />
          <circle cx="138" cy="55" r="15" fill={P} />
          <circle cx="138" cy="55" r="42" stroke={F} strokeWidth="1.5" strokeDasharray="4 5" opacity="0.5" />
          {[
            [96, 55],
            [138, 13],
            [180, 55],
            [138, 97],
          ].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r="9" fill={F} />
              <path d={`M${x} ${(y ?? 0) - 9}a9 9 0 0 0 0 18z`} fill="var(--card)" />
              <circle cx={x} cy={y} r="9" stroke={F} strokeWidth="2" />
            </g>
          ))}
        </>
      )}
    </svg>
  );
}
