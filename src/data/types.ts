export const GRADES = [5, 6, 7, 8] as const;
export type Grade = (typeof GRADES)[number];
export type ItemKind = "karikatur" | "deney";

/** Fen Bilimleri öğrenme alanları. */
export const AREAS = ["Fiziksel Olaylar", "Madde ve Doğası", "Canlılar ve Yaşam", "Dünya ve Evren"] as const;
export type Area = (typeof AREAS)[number];

export function parseGrade(value: unknown): Grade | undefined {
  const n = Number(value);
  return GRADES.find((g) => g === n);
}

export function parseArea(value: unknown): Area | undefined {
  return AREAS.find((a) => a === value);
}

export function isItemKind(value: unknown): value is ItemKind {
  return value === "karikatur" || value === "deney";
}

export const itemKey = (kind: ItemKind, itemId: string) => `${kind}:${itemId}`;

export function splitKey(key: string): { kind: ItemKind; itemId: string } | undefined {
  const i = key.indexOf(":");
  const kind = key.slice(0, i);
  const itemId = key.slice(i + 1);
  return i > 0 && isItemKind(kind) && itemId ? { kind, itemId } : undefined;
}
