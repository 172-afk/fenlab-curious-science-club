import { EGG_DENSITY, saltWaterDensity, shadowHeight, type VisualKind } from "@/data/experiments";

const P = "var(--primary)";
const S = "var(--success)";
const W = "var(--warning)";
const F = "var(--foreground)";
const B = "var(--border)";
const move = { transition: "all 0.35s ease-out" } as const;

/** Kaydırıcı değerine göre güncellenen küçük deney çizimi. */
export function ExperimentVisual({ kind, value, level }: { kind: VisualKind; value: number; level: number }) {
  return (
    <svg viewBox="0 0 240 140" className="h-44 w-full" role="img" aria-label="Deney çizimi">
      {kind === "golge" && <Golge d={value} />}
      {kind === "yumurta" && <Yumurta grams={value} level={level} />}
      {kind === "seker" && <Seker temp={value} level={level} />}
      {kind === "rampa" && <Rampa angle={value} level={level} />}
      {kind === "basinc" && <Basinc area={value} level={level} />}
      {kind === "kabarcik" && <Kabarcik light={value} level={level} />}
    </svg>
  );
}

function Golge({ d }: { d: number }) {
  const lampX = 20;
  const screenX = 205;
  const objX = lampX + d * 1.85;
  const half = (shadowHeight(d) * 1.25) / 2;
  return (
    <>
      <polygon points={`${lampX},70 ${screenX},4 ${screenX},136`} fill={W} opacity="0.22" />
      <polygon
        points={`${objX},64 ${screenX},${70 - half} ${screenX},${70 + half} ${objX},76`}
        fill={F}
        opacity="0.28"
        style={move}
      />
      <rect x={screenX} y="2" width="8" height="136" rx="3" fill={B} />
      <rect x={screenX} y={70 - half} width="8" height={half * 2} rx="2" fill={F} style={move} />
      <rect x={objX - 4} y="64" width="8" height="12" rx="3" fill={P} style={move} />
      <rect x={objX - 1} y="76" width="2" height="60" fill={B} style={move} />
      <rect x="4" y="62" width="18" height="16" rx="4" fill={W} />
      <rect x="0" y="66" width="6" height="8" rx="2" fill={F} />
    </>
  );
}

function Yumurta({ grams, level }: { grams: number; level: number }) {
  const diff = saltWaterDensity(grams) - EGG_DENSITY;
  const cy = diff < -0.005 ? 108 : diff > 0.005 ? 44 : 76;
  return (
    <>
      <rect x="70" y="34" width="100" height="92" fill={P} opacity={0.15 + 0.3 * level} style={move} />
      <path d="M66 14v108a8 8 0 0 0 8 8h92a8 8 0 0 0 8-8V14" fill="none" stroke={F} strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="120" cy={cy} rx="20" ry="15" fill="var(--warning-soft)" stroke={W} strokeWidth="3" style={move} />
      {Array.from({ length: Math.round(level * 10) }, (_, i) => (
        <circle key={i} cx={78 + ((i * 37) % 84)} cy={50 + ((i * 23) % 70)} r="1.6" fill={F} opacity="0.35" />
      ))}
    </>
  );
}

function Seker({ temp, level }: { temp: number; level: number }) {
  const cube = 26 - 16 * level;
  const hot = Math.min(1, Math.max(0, (temp - 5) / 85));
  return (
    <>
      <rect x="64" y="46" width="92" height="80" fill={`color-mix(in oklab, ${W} ${Math.round(hot * 100)}%, ${P})`} opacity="0.3" style={move} />
      <path d="M60 30v92a8 8 0 0 0 8 8h84a8 8 0 0 0 8-8V30" fill="none" stroke={F} strokeWidth="4" strokeLinecap="round" />
      <rect x={110 - cube / 2} y={124 - cube} width={cube} height={cube} rx="3" fill="var(--background)" stroke={F} strokeWidth="2.5" style={move} />
      {temp >= 50 &&
        [86, 110, 134].map((x) => (
          <path key={x} d={`M${x} 24c-6-6 6-10 0-18`} fill="none" stroke={F} strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
        ))}
      <rect x="192" y="20" width="12" height="100" rx="6" fill="var(--background)" stroke={F} strokeWidth="2.5" />
      <rect x="195" y={117 - 92 * hot} width="6" height={92 * hot + 1} rx="3" fill="var(--destructive)" style={move} />
      <circle cx="198" cy="124" r="10" fill="var(--destructive)" />
    </>
  );
}

function Rampa({ angle, level }: { angle: number; level: number }) {
  const rad = (angle * Math.PI) / 180;
  const L = 125;
  const topY = 124 - L * Math.sin(rad);
  const endX = 40 + L * Math.cos(rad);
  const arrow = 18 + 38 * level;
  return (
    <>
      <polygon points={`40,${topY} 40,124 ${endX},124`} fill="var(--primary-soft)" stroke={P} strokeWidth="3" strokeLinejoin="round" style={move} />
      <line x1="10" y1="126" x2="232" y2="126" stroke={F} strokeWidth="4" strokeLinecap="round" />
      <g transform={`translate(40 ${topY}) rotate(${angle})`} style={move}>
        <rect x="6" y="-20" width="30" height="12" rx="4" fill={W} />
        <circle cx="13" cy="-6" r="5" fill={F} />
        <circle cx="29" cy="-6" r="5" fill={F} />
        <path d={`M44 -14h${arrow}m-7 -6l7 6-7 6`} fill="none" stroke={S} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <text x={Math.max(endX - 34, 62)} y="118" fontSize="13" fontWeight="800" fill={P}>
        {angle}°
      </text>
    </>
  );
}

function Basinc({ area, level }: { area: number; level: number }) {
  const w = 24 + 150 * (area / 600);
  const h = 70 - w * 0.3;
  const dent = 3 + 26 * level;
  const x = 120 - w / 2;
  return (
    <>
      <rect x="22" y="84" width="196" height="46" rx="8" fill={W} opacity="0.85" />
      {[40, 70, 100, 130, 160, 190].map((cx, i) => (
        <circle key={cx} cx={cx} cy={i % 2 ? 118 : 108} r="3.5" fill={F} opacity="0.18" />
      ))}
      <rect x={x - 3} y="82" width={w + 6} height={dent + 2} fill="var(--background)" style={move} />
      <rect x={x} y={84 + dent - h} width={w} height={h} rx="4" fill={P} style={move} />
      <rect x={x + 4} y={84 + dent - h + 5} width={Math.max(w - 8, 2)} height="4" rx="2" fill="var(--primary-foreground)" opacity="0.6" style={move} />
      <path d={`M120 ${70 + dent - h}v-22m-7 14l7 8 7-8`} fill="none" stroke={F} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={move} />
    </>
  );
}

function Kabarcik({ light, level }: { light: number; level: number }) {
  const n = Math.round(level * 12);
  return (
    <>
      <circle cx="206" cy="34" r={10 + light / 8} fill={W} opacity={0.2 + (light / 100) * 0.8} style={move} />
      <rect x="54" y="34" width="92" height="92" fill={P} opacity="0.16" />
      <path d="M50 14v108a8 8 0 0 0 8 8h84a8 8 0 0 0 8-8V14" fill="none" stroke={F} strokeWidth="4" strokeLinecap="round" />
      <path d="M100 126V62" stroke={S} strokeWidth="5" strokeLinecap="round" />
      {[110, 96, 82, 68].map((y, i) => (
        <path key={y} d={i % 2 ? `M100 ${y}q14-12 24-4q-12 10-24 4z` : `M100 ${y}q-14-12-24-4q12 10 24 4z`} fill={S} />
      ))}
      {Array.from({ length: n }, (_, i) => (
        <circle
          key={i}
          cx={88 + ((i * 17) % 26)}
          cy={56 - ((i * 11) % 22) + (i % 3) * 22}
          r={2.5 + (i % 3)}
          fill="var(--background)"
          stroke={P}
          strokeWidth="2"
        />
      ))}
    </>
  );
}
