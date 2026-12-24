export const GRADES = [5, 6, 7, 8] as const;
export type Grade = (typeof GRADES)[number];
export type ItemKind = "karikatur" | "deney";

export function parseGrade(value: unknown): Grade | undefined {
  const n = Number(value);
  return GRADES.find((g) => g === n);
}
