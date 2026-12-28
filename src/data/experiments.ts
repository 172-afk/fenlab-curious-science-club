import type { LucideIcon } from "lucide-react";
import { Flashlight, Egg, CupSoda, TrendingUp, BookOpen, Sprout } from "lucide-react";
import type { Area, Grade } from "./types";

export type VisualKind = "golge" | "yumurta" | "seker" | "rampa" | "basinc" | "kabarcik";

export interface SimResult {
  /** Büyük yazılan ölçüm, ör. "25 cm" */
  value: string;
  /** Ölçümün adı */
  label: string;
  /** 0-1 arası gösterge düzeyi */
  level: number;
  /** Öğrenciye gözlem cümlesi */
  message: string;
}

export interface Prediction {
  question: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  /** Gözlemden sonra gösterilen kısa sonuç cümlesi */
  result: string;
}

export interface Experiment {
  id: string;
  title: string;
  grade: Grade;
  unit: string;
  area: Area;
  icon: LucideIcon;
  visual: VisualKind;
  /** Kaydırıcı açılmadan önce sorulan tahmin sorusu */
  prediction: Prediction;
  summary: string;
  duration: string;
  materials: string[];
  steps: string[];
  why: string;
  safety: string;
  slider: { label: string; min: number; max: number; step: number; unit: string; initial: number };
  simNote: string;
  simulate: (value: number) => SimResult;
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const tr = (n: number, digits = 1) =>
  n.toLocaleString("tr-TR", { minimumFractionDigits: 0, maximumFractionDigits: digits });

/** Gölge boyu: 10 cm'lik cisim, perde fenerden 100 cm uzakta. */
export function shadowHeight(distanceCm: number): number {
  return (10 * 100) / distanceCm;
}

/** 300 mL suda çözünen tuzun (g) yaklaşık yoğunluğa (g/cm³) etkisi. */
export function saltWaterDensity(saltGrams: number): number {
  return 1 + 0.002 * saltGrams;
}
export const EGG_DENSITY = 1.07;
export function eggState(saltGrams: number): "batar" | "askida" | "yuzer" {
  const d = saltWaterDensity(saltGrams);
  if (d < EGG_DENSITY - 0.005) return "batar";
  if (d > EGG_DENSITY + 0.005) return "yuzer";
  return "askida";
}

/** Bir küp şekerin karıştırmadan çözünme süresi (s) için örnek model. */
export function dissolveSeconds(tempC: number): number {
  return 300 * Math.pow(0.5, (tempC - 20) / 25);
}

/** 1 m'lik sürtünmesiz rampanın sonundaki sürat (m/s). */
export function rampSpeed(angleDeg: number): number {
  const h = Math.sin((angleDeg * Math.PI) / 180);
  return Math.sqrt(2 * 9.8 * h);
}

/** 20 N ağırlığın verilen yüzeye (cm²) uyguladığı basınç (Pa). */
export function pressurePa(areaCm2: number): number {
  return 20 / (areaCm2 / 10000);
}

/** Işık şiddetine (%) göre dakikadaki kabarcık sayısı; yüksek ışıkta doygunluğa yaklaşır. */
export function bubblesPerMinute(lightPercent: number): number {
  return Math.round((40 * lightPercent) / (lightPercent + 30));
}

export const experiments: Experiment[] = [
  {
    id: "golge-oyunu",
    title: "Gölge Oyunu",
    grade: 5,
    unit: "Işığın Yayılması",
    area: "Fiziksel Olaylar",
    prediction: {
      question: "Feneri oyuncağa yaklaştırırsan gölgeye ne olur?",
      options: ["Gölge büyür", "Gölge küçülür", "Gölge değişmez"],
      correctIndex: 0,
      result: "Fener cisme yaklaştıkça gölge büyür.",
    },
    icon: Flashlight,
    visual: "golge",
    summary: "El fenerini yaklaştırıp uzaklaştırarak gölgenin boyunu değiştir.",
    duration: "10 dk",
    materials: ["El feneri", "Küçük bir oyuncak veya silgi (yaklaşık 10 cm)", "Beyaz duvar ya da karton perde", "Cetvel veya mezura"],
    steps: [
      "Odayı karart ve oyuncağı duvarın önüne, masaya yerleştir.",
      "El fenerini oyuncaktan 50 cm uzağa koy ve duvardaki gölgenin boyunu ölç.",
      "Feneri oyuncağa yaklaştır, gölge boyunu tekrar ölç ve not et.",
      "Feneri uzaklaştırarak aynı ölçümü yinele; sonuçları karşılaştır.",
    ],
    why: "Işık doğrusal yolla yayılır. Saydam olmayan cisim ışığı geçirmediği için arkasında gölge oluşur. Işık kaynağı cisme yaklaştıkça cismin kestiği ışınlar daha geniş bir açıyla yayılır ve gölge büyür; kaynak uzaklaştıkça gölge küçülür.",
    safety: "El fenerini kimsenin gözüne doğru tutma.",
    slider: { label: "Fener ile cisim arası uzaklık", min: 10, max: 90, step: 5, unit: "cm", initial: 50 },
    simNote: "Cisim 10 cm boyunda, perde fenerden 100 cm uzakta kabul edildi.",
    simulate: (d) => {
      const h = shadowHeight(d);
      return {
        value: `${tr(h)} cm`,
        label: "Gölge boyu",
        level: clamp01((h - 11) / 89),
        message:
          d <= 25
            ? "Fener çok yakın: gölge kocaman oldu!"
            : d <= 60
              ? "Fener orta uzaklıkta: gölge cisimden belirgin şekilde büyük."
              : "Fener uzaklaştı: gölge küçüldü ve cismin boyuna yaklaştı.",
      };
    },
  },
  {
    id: "yuzen-yumurta",
    title: "Yüzen Yumurta",
    grade: 6,
    unit: "Yoğunluk",
    area: "Madde ve Doğası",
    prediction: {
      question: "Suya tuz ekledikçe yumurtaya ne olur?",
      options: ["Daha hızlı batar", "Dipte kalmaya devam eder", "Yükselir ve sonunda yüzer"],
      correctIndex: 2,
      result: "Tuz eklendikçe su yoğunlaşır ve yumurta yüzer.",
    },
    icon: Egg,
    visual: "yumurta",
    summary: "Suya tuz ekleyerek batan yumurtayı yüzdür.",
    duration: "15 dk",
    materials: ["1 çiğ yumurta", "Büyük şeffaf bardak", "300 mL su", "Sofra tuzu", "Tatlı kaşığı"],
    steps: [
      "Bardağa 300 mL su koy ve yumurtayı yavaşça içine bırak. Ne olduğunu gözle.",
      "Yumurtayı çıkar, suya bir tatlı kaşığı tuz ekleyip iyice karıştır.",
      "Yumurtayı tekrar suya bırak ve konumunu not et.",
      "Yumurta yüzene kadar tuz eklemeye devam et; kaç kaşıkta yüzdüğünü yaz.",
    ],
    why: "Bir cisim, yoğunluğu sıvının yoğunluğundan büyükse batar, küçükse yüzer, eşitse askıda kalır. Tuz suda çözündükçe suyun kütlesi artar, hacmi ise çok az değişir; yani tuzlu suyun yoğunluğu artar. Yoğunluk yumurtanınkini geçince yumurta yüzer.",
    safety: "Deneyden sonra ellerini yıka; çiğ yumurtayı ağzına götürme.",
    slider: { label: "Suya eklenen tuz", min: 0, max: 60, step: 5, unit: "g", initial: 0 },
    simNote: "300 mL su ve yoğunluğu yaklaşık 1,07 g/cm³ olan bir yumurta için yaklaşık değerlerdir.",
    simulate: (g) => {
      const d = saltWaterDensity(g);
      const state = eggState(g);
      return {
        value: `${tr(d, 2)} g/cm³`,
        label: "Tuzlu suyun yoğunluğu",
        level: clamp01((d - 1) / 0.12),
        message:
          state === "batar"
            ? "Su yumurtadan daha az yoğun: yumurta dibe batıyor."
            : state === "askida"
              ? "Yoğunluklar neredeyse eşit: yumurta suyun ortasında askıda kalıyor."
              : "Tuzlu su artık yumurtadan daha yoğun: yumurta yüzüyor!",
      };
    },
  },
  {
    id: "seker-yarisi",
    title: "Şeker Yarışı",
    grade: 6,
    unit: "Çözünme Hızı",
    area: "Madde ve Doğası",
    prediction: {
      question: "Su ısındıkça şekerin çözünme süresi nasıl değişir?",
      options: ["Uzar", "Kısalır", "Değişmez"],
      correctIndex: 1,
      result: "Su ısındıkça şeker daha kısa sürede çözünür.",
    },
    icon: CupSoda,
    visual: "seker",
    summary: "Küp şeker soğuk suda mı, ılık suda mı daha hızlı çözünür?",
    duration: "15 dk",
    materials: ["3 küp şeker", "3 şeffaf bardak", "Soğuk, oda sıcaklığında ve ılık su", "Kronometre (telefon)", "Termometre (varsa)"],
    steps: [
      "Bardaklara eşit miktarda soğuk, oda sıcaklığında ve ılık su koy.",
      "Üç bardağa aynı anda birer küp şeker at ve kronometreyi başlat.",
      "Karıştırmadan bekle; her şekerin tamamen çözündüğü süreyi kaydet.",
      "Süreleri karşılaştır ve sıcaklık ile çözünme hızı arasındaki ilişkiyi yaz.",
    ],
    why: "Sıcaklık arttıkça su tanecikleri daha hızlı hareket eder ve şeker taneciklerine daha sık, daha güçlü çarpar. Böylece şeker tanecikleri birbirinden daha çabuk ayrılır ve suyun içine dağılır; çözünme hızlanır.",
    safety: "Kaynar su kullanma; ılık suyu bir yetişkinle birlikte hazırla.",
    slider: { label: "Suyun sıcaklığı", min: 5, max: 90, step: 5, unit: "°C", initial: 20 },
    simNote: "Süreler örnek bir modele göredir; kendi ölçümlerinle karşılaştır.",
    simulate: (t) => {
      const s = dissolveSeconds(t);
      const min = Math.floor(s / 60);
      const sec = Math.round(s % 60);
      return {
        value: min > 0 ? `${min} dk ${sec} sn` : `${sec} sn`,
        label: "Tahmini çözünme süresi",
        level: clamp01(1 - s / 460),
        message:
          t < 20
            ? "Soğuk suda tanecikler yavaş: şeker uzun süre dipte kalıyor."
            : t < 50
              ? "Ilık suda tanecikler hızlandı: şeker daha çabuk çözünüyor."
              : "Sıcak suda tanecikler çok hızlı: şeker kısa sürede kayboluyor!",
      };
    },
  },
  {
    id: "egik-duzlem",
    title: "Eğik Düzlemde Araba",
    grade: 7,
    unit: "Kuvvet ve Enerji",
    area: "Fiziksel Olaylar",
    prediction: {
      question: "Rampayı dikleştirirsen araba rampanın sonunda nasıl olur?",
      options: ["Daha yavaş olur", "Aynı süratte olur", "Daha süratli olur"],
      correctIndex: 2,
      result: "Eğim arttıkça araba rampanın sonunda daha süratli olur.",
    },
    icon: TrendingUp,
    visual: "rampa",
    summary: "Rampanın eğimini değiştir, oyuncak arabanın süratini karşılaştır.",
    duration: "20 dk",
    materials: ["Oyuncak araba", "1 metrelik düz tahta veya kalın karton", "Birkaç kitap", "Cetvel", "Kronometre"],
    steps: [
      "Tahtanın bir ucunu bir kitabın üzerine koyarak rampa oluştur.",
      "Arabayı rampanın tepesinden itmeden bırak ve inme süresini ölç.",
      "Kitap sayısını artırarak rampayı dikleştir ve ölçümü tekrarla.",
      "Rampa yüksekliği ile arabanın sürati arasındaki ilişkiyi tabloya yaz.",
    ],
    why: "Araba rampanın tepesindeyken yüksekliğinden dolayı çekim potansiyel enerjisine sahiptir. Aşağı inerken bu enerji kinetik enerjiye dönüşür. Eğim arttıkça arabanın başlangıç yüksekliği ve potansiyel enerjisi artar; bu yüzden rampanın sonunda daha süratli olur.",
    safety: "Rampayı masanın kenarına kurma; arabanın önünde kimse durmasın.",
    slider: { label: "Rampanın eğim açısı", min: 5, max: 60, step: 5, unit: "°", initial: 20 },
    simNote: "Rampa 1 m uzunluğunda ve sürtünme yok sayılmıştır; gerçek ölçümlerin biraz daha düşük çıkar.",
    simulate: (a) => {
      const v = rampSpeed(a);
      const h = Math.sin((a * Math.PI) / 180) * 100;
      return {
        value: `${tr(v)} m/s`,
        label: `Rampa sonundaki sürat (yükseklik ${tr(h, 0)} cm)`,
        level: clamp01(v / 4.2),
        message:
          a <= 15
            ? "Eğim az: araba yavaşça iniyor."
            : a <= 40
              ? "Eğim arttı: daha fazla potansiyel enerji kinetik enerjiye dönüşüyor."
              : "Rampa çok dik: araba adeta uçuyor!",
      };
    },
  },
  {
    id: "sunger-ve-kitap",
    title: "Sünger ve Kitap",
    grade: 8,
    unit: "Katı Basıncı",
    area: "Fiziksel Olaylar",
    prediction: {
      question: "Kitabı dar kenarı üzerine koyarsan sünger nasıl çöker?",
      options: ["Daha az çöker", "Daha çok çöker", "Aynı kadar çöker"],
      correctIndex: 1,
      result: "Yüzey küçüldükçe basınç artar ve sünger daha çok çöker.",
    },
    icon: BookOpen,
    visual: "basinc",
    summary: "Aynı kitabı farklı yüzeyleriyle süngere koy, basıncı karşılaştır.",
    duration: "10 dk",
    materials: ["Kalın bir kitap veya birkaç kitap (yaklaşık 2 kg)", "Yumuşak büyük bir sünger", "Cetvel"],
    steps: [
      "Kitabı geniş yüzeyi alta gelecek şekilde süngerin üzerine koy.",
      "Süngerin ne kadar çöktüğünü cetvelle ölç ve not et.",
      "Aynı kitabı bu kez dar kenarı üzerine dikkatlice yerleştir.",
      "Çökme miktarlarını karşılaştır: ağırlık aynıyken ne değişti?",
    ],
    why: "Katı basıncı, yüzeye dik uygulanan kuvvetin yüzey alanına bölünmesiyle bulunur (P = F / A). Kitabın ağırlığı değişmediği hâlde temas eden yüzey küçüldükçe aynı kuvvet daha küçük alana yayılır ve basınç artar; sünger daha çok çöker.",
    safety: "Kitabı dar kenarında tutarken devrilmemesi için elinle destekle.",
    slider: { label: "Süngere temas eden yüzey alanı", min: 20, max: 600, step: 20, unit: "cm²", initial: 300 },
    simNote: "Kitabın ağırlığı 20 N (yaklaşık 2 kg) kabul edildi.",
    simulate: (a) => {
      const p = pressurePa(a);
      return {
        value: `${tr(p, 0)} Pa`,
        label: "Süngere uygulanan basınç",
        level: clamp01((p - 333) / (10000 - 333)),
        message:
          a >= 400
            ? "Geniş yüzey: kuvvet yayıldı, sünger çok az çöküyor."
            : a >= 120
              ? "Yüzey küçüldü: basınç arttı, çökme belirginleşti."
              : "Çok dar yüzey: aynı ağırlık süngeri derinden çökertiyor!",
      };
    },
  },
  {
    id: "su-bitkisi-kabarciklari",
    title: "Su Bitkisi Kabarcıkları",
    grade: 8,
    unit: "Fotosentez",
    area: "Canlılar ve Yaşam",
    prediction: {
      question: "Işığı artırırsan kabarcık sayısı ne olur?",
      options: ["Artar", "Azalır", "Değişmez"],
      correctIndex: 0,
      result: "Işık arttıkça kabarcık sayısı artar, sonra artış yavaşlar.",
    },
    icon: Sprout,
    visual: "kabarcik",
    summary: "Işığı artırıp azaltarak su bitkisinin çıkardığı kabarcıkları say.",
    duration: "25 dk",
    materials: ["Bir dal su bitkisi (Elodea)", "Şeffaf kavanoz ve su", "Masa lambası", "Kronometre", "Cetvel"],
    steps: [
      "Su bitkisini kesik ucu yukarı gelecek şekilde su dolu kavanoza yerleştir.",
      "Lambayı kavanozdan 50 cm uzağa koy, 2 dakika bekle ve 1 dakikada çıkan kabarcıkları say.",
      "Lambayı 25 cm'ye yaklaştır, yine 2 dakika bekleyip kabarcıkları say.",
      "Lambayı kapat, kabarcık sayısını tekrar ölç ve üç sonucu karşılaştır.",
    ],
    why: "Bitkiler ışık enerjisini kullanarak karbondioksit ve sudan besin ve oksijen üretir; buna fotosentez denir. Çıkan kabarcıklar oksijen gazıdır. Işık şiddeti arttıkça fotosentez hızlanır ve kabarcık sayısı artar; ancak belli bir noktadan sonra hız daha fazla artmaz.",
    safety: "Lambayı suya değdirme; ıslak elle prize dokunma.",
    slider: { label: "Işık şiddeti", min: 0, max: 100, step: 5, unit: "%", initial: 40 },
    simNote: "Kabarcık sayıları örnek bir modele göredir.",
    simulate: (l) => {
      const b = bubblesPerMinute(l);
      return {
        value: `${b} kabarcık/dk`,
        label: "Oksijen kabarcığı sayısı",
        level: clamp01(b / 31),
        message:
          l === 0
            ? "Işık yok: fotosentez durdu, kabarcık çıkmıyor."
            : l < 50
              ? "Işık arttıkça fotosentez hızlanıyor, kabarcıklar çoğalıyor."
              : "Işık çok güçlü: kabarcık sayısı artık yavaş artıyor, hız sınırına yaklaştı.",
      };
    },
  },
];

export function getExperiment(id: string): Experiment | undefined {
  return experiments.find((e) => e.id === id);
}
