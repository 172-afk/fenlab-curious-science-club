import { parseArea, parseGrade, type Area, type Grade } from "./types";

/** `/`, `/karikaturler` ve `/deneyler` sayfalarının adres çubuğu filtreleri. */
export interface ListSearch {
  sinif?: Grade;
  q?: string;
  alan?: Area;
}

export function cleanSearch(input: { sinif?: Grade | undefined; q?: string | undefined; alan?: Area | undefined }): ListSearch {
  const out: ListSearch = {};
  if (input.sinif) out.sinif = input.sinif;
  if (input.q && input.q.trim()) out.q = input.q.slice(0, 60);
  if (input.alan) out.alan = input.alan;
  return out;
}

export function parseListSearch(search: Record<string, unknown>): ListSearch {
  const raw = search["q"];
  const q = typeof raw === "string" ? raw : typeof raw === "number" ? String(raw) : undefined;
  return cleanSearch({ sinif: parseGrade(search["sinif"]), q, alan: parseArea(search["alan"]) });
}

const FOLD: Record<string, string> = { ı: "i", ş: "s", ğ: "g", ü: "u", ö: "o", ç: "c", â: "a", î: "i", û: "u" };

/** Büyük/küçük harf ve Türkçe karakter farkını yok sayar: "isi" yazan "Isı"yı bulur. */
export function foldText(text: string): string {
  return text.toLocaleLowerCase("tr-TR").replace(/[ışğüöçâîû]/g, (c) => FOLD[c] ?? c);
}

export interface Filterable {
  grade: Grade;
  area: Area;
  /** Aramada taranacak metinler */
  text: string[];
}

export function matchesFilter(item: Filterable, filter: ListSearch): boolean {
  if (filter.sinif && item.grade !== filter.sinif) return false;
  if (filter.alan && item.area !== filter.alan) return false;
  const words = foldText(filter.q ?? "").split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const haystack = foldText(item.text.join(" "));
  return words.every((w) => haystack.includes(w));
}
