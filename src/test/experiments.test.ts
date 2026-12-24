import { describe, expect, it } from "vitest";
import { cartoons } from "@/data/cartoons";
import {
  bubblesPerMinute,
  dissolveSeconds,
  eggState,
  experiments,
  pressurePa,
  rampSpeed,
  shadowHeight,
} from "@/data/experiments";

describe("mini deney simülasyonları", () => {
  it("fener yaklaştıkça gölge büyür", () => {
    expect(shadowHeight(50)).toBe(20);
    expect(shadowHeight(20)).toBeGreaterThan(shadowHeight(80));
  });

  it("tuz arttıkça yumurta önce batar, sonra askıda kalır, sonra yüzer", () => {
    expect(eggState(0)).toBe("batar");
    expect(eggState(35)).toBe("askida");
    expect(eggState(60)).toBe("yuzer");
  });

  it("sıcak suda şeker daha çabuk çözünür", () => {
    expect(dissolveSeconds(20)).toBe(300);
    expect(dissolveSeconds(70)).toBeLessThan(dissolveSeconds(20));
  });

  it("eğim arttıkça araba hızlanır", () => {
    expect(rampSpeed(30)).toBeCloseTo(Math.sqrt(9.8), 5);
    expect(rampSpeed(60)).toBeGreaterThan(rampSpeed(10));
  });

  it("basınç kuvvetin alana bölümüdür", () => {
    expect(pressurePa(100)).toBeCloseTo(2000, 5);
    expect(pressurePa(20)).toBeGreaterThan(pressurePa(600));
  });

  it("ışık yokken kabarcık çıkmaz, ışık arttıkça çoğalır", () => {
    expect(bubblesPerMinute(0)).toBe(0);
    expect(bubblesPerMinute(100)).toBeGreaterThan(bubblesPerMinute(30));
  });

  it("her deneyin kaydırıcısı tüm aralıkta 0-1 arası bir düzey verir", () => {
    for (const e of experiments) {
      for (const v of [e.slider.min, e.slider.initial, e.slider.max]) {
        const r = e.simulate(v);
        expect(r.level).toBeGreaterThanOrEqual(0);
        expect(r.level).toBeLessThanOrEqual(1);
      }
    }
  });
});

describe("kavram karikatürleri", () => {
  it("her karikatürde tam olarak bir doğru karakter vardır", () => {
    for (const c of cartoons) {
      expect(c.options.filter((o) => o.correct)).toHaveLength(1);
    }
  });
});
