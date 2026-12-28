import type { LucideIcon } from "lucide-react";
import { Award, FlaskConical, Sparkles, Star, Target, Trophy } from "lucide-react";
import { itemKey } from "./types";

export interface ProgressEntry {
  /** Karikatür ilk denemede çözüldü / deneydeki tahmin tuttu */
  firstTry: boolean;
}
export type ProgressMap = Record<string, ProgressEntry>;

export interface ProgressSummary {
  cartoonsDone: number;
  cartoonsTotal: number;
  firstTryCartoons: number;
  experimentsDone: number;
  experimentsTotal: number;
}

/** Yalnızca hâlâ yayında olan içerikler sayılır. */
export function summarizeProgress(progress: ProgressMap, cartoonIds: string[], experimentIds: string[]): ProgressSummary {
  const doneCartoons = cartoonIds.map((id) => progress[itemKey("karikatur", id)]).filter((p) => p !== undefined);
  const doneExperiments = experimentIds.filter((id) => progress[itemKey("deney", id)] !== undefined);
  return {
    cartoonsDone: doneCartoons.length,
    cartoonsTotal: cartoonIds.length,
    firstTryCartoons: doneCartoons.filter((p) => p.firstTry).length,
    experimentsDone: doneExperiments.length,
    experimentsTotal: experimentIds.length,
  };
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  earned: (s: ProgressSummary) => boolean;
}

export const BADGES: Badge[] = [
  { id: "ilk-adim", title: "İlk Adım", description: "İlk karikatürünü çöz", icon: Sparkles, earned: (s) => s.cartoonsDone >= 1 },
  { id: "keskin-goz", title: "Keskin Göz", description: "3 karikatürü ilk denemede çöz", icon: Target, earned: (s) => s.firstTryCartoons >= 3 },
  {
    id: "kavram-avcisi",
    title: "Kavram Avcısı",
    description: "Tüm karikatürleri çöz",
    icon: Trophy,
    earned: (s) => s.cartoonsTotal > 0 && s.cartoonsDone === s.cartoonsTotal,
  },
  { id: "genc-bilim-insani", title: "Genç Bilim İnsanı", description: "İlk deneyini tamamla", icon: FlaskConical, earned: (s) => s.experimentsDone >= 1 },
  {
    id: "laboratuvar-ustasi",
    title: "Laboratuvar Ustası",
    description: "Tüm deneyleri tamamla",
    icon: Award,
    earned: (s) => s.experimentsTotal > 0 && s.experimentsDone === s.experimentsTotal,
  },
  {
    id: "fenlab-yildizi",
    title: "FenLab Yıldızı",
    description: "Bütün karikatür ve deneyleri bitir",
    icon: Star,
    earned: (s) =>
      s.cartoonsTotal + s.experimentsTotal > 0 && s.cartoonsDone === s.cartoonsTotal && s.experimentsDone === s.experimentsTotal,
  },
];
