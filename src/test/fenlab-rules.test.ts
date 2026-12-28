import { describe, expect, it } from "vitest";
import { BADGES, summarizeProgress } from "@/data/badges";
import { answerStep, cartoons } from "@/data/cartoons";
import { experiments } from "@/data/experiments";
import { matchesFilter, parseListSearch } from "@/data/filter";

const earned = (s: ReturnType<typeof summarizeProgress>) => BADGES.filter((b) => b.earned(s)).map((b) => b.id);

describe("karikatürde ipucu ve ikinci deneme", () => {
  it("ilk yanlışta ipucu verir, ikinci yanlışta cevabı açıklar", () => {
    expect(answerStep(false, 0)).toBe("ipucu");
    expect(answerStep(false, 1)).toBe("yanlis");
  });

  it("doğru cevap her denemede kabul edilir", () => {
    expect(answerStep(true, 0)).toBe("dogru");
    expect(answerStep(true, 1)).toBe("dogru");
  });

  it("her karikatürün bir ipucu vardır", () => {
    for (const c of cartoons) expect(c.hint.length).toBeGreaterThan(10);
  });
});

describe("ilerleme ve rozetler", () => {
  const cIds = ["a", "b", "c", "d"];
  const eIds = ["x", "y"];

  it("çözülen karikatürleri ve tamamlanan deneyleri sayar, silinmiş içeriği saymaz", () => {
    const s = summarizeProgress(
      { "karikatur:a": { firstTry: true }, "karikatur:b": { firstTry: false }, "karikatur:eski": { firstTry: true }, "deney:x": { firstTry: false } },
      cIds,
      eIds,
    );
    expect(s).toEqual({ cartoonsDone: 2, cartoonsTotal: 4, firstTryCartoons: 1, experimentsDone: 1, experimentsTotal: 2 });
  });

  it("hiç ilerleme yokken rozet verilmez", () => {
    expect(earned(summarizeProgress({}, cIds, eIds))).toEqual([]);
  });

  it("ilk karikatür ve ilk deney kendi rozetini kazandırır", () => {
    expect(earned(summarizeProgress({ "karikatur:a": { firstTry: false } }, cIds, eIds))).toEqual(["ilk-adim"]);
    expect(earned(summarizeProgress({ "deney:x": { firstTry: false } }, cIds, eIds))).toEqual(["genc-bilim-insani"]);
  });

  it("Keskin Göz için 3 karikatür ilk denemede çözülmelidir", () => {
    const two = { "karikatur:a": { firstTry: true }, "karikatur:b": { firstTry: true }, "karikatur:c": { firstTry: false } };
    expect(earned(summarizeProgress(two, cIds, eIds))).not.toContain("keskin-goz");
    expect(earned(summarizeProgress({ ...two, "karikatur:d": { firstTry: true } }, cIds, eIds))).toContain("keskin-goz");
  });

  it("her şey bitince tüm rozetler kazanılır", () => {
    const all = Object.fromEntries([...cIds.map((id) => `karikatur:${id}`), ...eIds.map((id) => `deney:${id}`)].map((k) => [k, { firstTry: true }]));
    expect(earned(summarizeProgress(all, cIds, eIds))).toHaveLength(BADGES.length);
  });
});

describe("konu araması ve filtreler", () => {
  const isi = { grade: 6 as const, area: "Madde ve Doğası" as const, text: ["Isı ve Sıcaklık", "Madde ve Isı"] };

  it("Türkçe karakter ve büyük/küçük harf farkını yok sayar", () => {
    expect(matchesFilter(isi, { q: "isi" })).toBe(true);
    expect(matchesFilter(isi, { q: "SICAKLIK" })).toBe(true);
    expect(matchesFilter(isi, { q: "basınç" })).toBe(false);
  });

  it("sınıf, alan ve arama birlikte uygulanır", () => {
    expect(matchesFilter(isi, { sinif: 6, alan: "Madde ve Doğası", q: "ısı" })).toBe(true);
    expect(matchesFilter(isi, { sinif: 7, q: "ısı" })).toBe(false);
    expect(matchesFilter(isi, { alan: "Fiziksel Olaylar" })).toBe(false);
  });

  it("adresteki geçersiz değerleri atar", () => {
    expect(parseListSearch({ sinif: "9", alan: "Kimya", q: "  " })).toEqual({});
    expect(parseListSearch({ sinif: "7", alan: "Dünya ve Evren", q: "ay" })).toEqual({ sinif: 7, alan: "Dünya ve Evren", q: "ay" });
  });
});

describe("deney tahminleri", () => {
  it("her deneyde üç seçenekli bir tahmin sorusu vardır", () => {
    for (const e of experiments) {
      expect(e.prediction.options).toHaveLength(3);
      expect(e.prediction.options[e.prediction.correctIndex]).toBeTruthy();
    }
  });
});
