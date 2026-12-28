import type { LucideIcon } from "lucide-react";
import { Glasses, Droplets, Leaf, Lightbulb, Thermometer, Moon } from "lucide-react";
import type { Area, Grade } from "./types";

export type CharacterId = "elif" | "can" | "zeynep";
export type SceneKind = "kalem" | "sise" | "bitki" | "devre" | "buz" | "ay";

export interface CartoonOption {
  character: CharacterId;
  text: string;
  correct: boolean;
}

export interface Cartoon {
  id: string;
  title: string;
  grade: Grade;
  unit: string;
  area: Area;
  icon: LucideIcon;
  /** Konuya özel çizim */
  visual: SceneKind;
  scene: string;
  question: string;
  options: [CartoonOption, CartoonOption, CartoonOption];
  /** İlk yanlış cevaptan sonra gösterilen, cevabı söylemeyen ipucu */
  hint: string;
  explanation: string;
  misconception: string;
}

export const CHARACTERS: Record<CharacterId, { name: string; tone: "primary" | "success" | "warning" }> = {
  elif: { name: "Elif", tone: "primary" },
  can: { name: "Can", tone: "success" },
  zeynep: { name: "Zeynep", tone: "warning" },
};

export const cartoons: Cartoon[] = [
  {
    id: "isigin-kirilmasi",
    title: "Işığın Kırılması",
    grade: 7,
    unit: "Işığın Madde ile Etkileşimi",
    area: "Fiziksel Olaylar",
    visual: "kalem",
    icon: Glasses,
    scene: "Su dolu bardağa konan kalem, yandan bakınca kırılmış gibi görünüyor.",
    question: "Kalem neden kırık görünüyor?",
    options: [
      { character: "elif", text: "Su kalemi gerçekten büküyor, sudan çıkarınca düzeliyor.", correct: false },
      {
        character: "can",
        text: "Işık sudan havaya geçerken doğrultu değiştiriyor, bu yüzden kalemi kırık görüyoruz.",
        correct: true,
      },
      { character: "zeynep", text: "Gözümüz suda yanılıyor, bunun ışıkla bir ilgisi yok.", correct: false },
    ],
    hint: "Kalemi sudan çıkarınca dümdüz. Değişen kalem mi, yoksa gözüne gelen ışığın izlediği yol mu?",
    explanation:
      "Işık, yoğunluğu farklı saydam bir ortamdan diğerine eğik açıyla geçerken hızı değişir ve doğrultu değiştirir. Buna ışığın kırılması denir. Kalemin sudaki kısmından gelen ışınlar su yüzeyinde kırıldığı için gözümüz o kısmı olduğundan farklı bir yerde algılar.",
    misconception: "Kalem bükülmez; değişen şey ışığın izlediği yoldur.",
  },
  {
    id: "sivi-basinci",
    title: "Katı-Sıvı Basıncı",
    grade: 8,
    unit: "Basınç",
    area: "Fiziksel Olaylar",
    visual: "sise",
    icon: Droplets,
    scene: "Su dolu bir pet şişenin yan yüzüne alt alta üç eşit delik açılıyor.",
    question: "Su hangi delikten en uzağa fışkırır?",
    options: [
      {
        character: "elif",
        text: "En alttaki delikten! Derinlik arttıkça sıvı basıncı da artar.",
        correct: true,
      },
      { character: "can", text: "En üstteki delikten, çünkü su yüzeye daha yakın ve daha serbest.", correct: false },
      { character: "zeynep", text: "Delikler eşit olduğuna göre hepsinden aynı uzaklığa fışkırır.", correct: false },
    ],
    hint: "Havuzda dibe doğru daldıkça kulaklarında ne hissedersin?",
    explanation:
      "Sıvı basıncı, sıvının derinliğine ve yoğunluğuna bağlıdır. Derinlik arttıkça üstteki sıvının ağırlığı artar ve basınç büyür. En alttaki delik en derinde olduğu için su oradan en hızlı çıkar ve en uzağa fışkırır. Barajların tabana doğru kalınlaşmasının nedeni de budur.",
    misconception: "Sıvı basıncı deliğin büyüklüğüne veya kabın şekline değil, derinliğe bağlıdır.",
  },
  {
    id: "fotosentez-solunum",
    title: "Fotosentez ve Solunum",
    grade: 8,
    unit: "Enerji Dönüşümleri ve Çevre Bilimi",
    area: "Canlılar ve Yaşam",
    visual: "bitki",
    icon: Leaf,
    scene: "Sınıftaki saksı bitkisinin başında üç arkadaş tartışıyor.",
    question: "Bitkiler ne zaman solunum yapar?",
    options: [
      { character: "elif", text: "Bitkiler gündüz fotosentez, gece ise solunum yapar.", correct: false },
      { character: "can", text: "Bitkiler solunum yapmaz; onlar sadece fotosentez yapar.", correct: false },
      {
        character: "zeynep",
        text: "Bitkiler gece gündüz solunum yapar; fotosentezi ise ışık varken yapar.",
        correct: true,
      },
    ],
    hint: "Sen uyurken nefes almayı bırakıyor musun? Bitkinin de her an enerjiye ihtiyacı var.",
    explanation:
      "Solunum, canlının yaşamak için gereken enerjiyi besinlerden elde etmesidir ve hiç durmaz. Bitkiler de tüm canlılar gibi gece gündüz solunum yapar. Fotosentez ise ışık gerektirir; bitki ışık varken karbondioksit ve suyu kullanarak besin ve oksijen üretir.",
    misconception: "Fotosentez ve solunum nöbetleşe çalışmaz; gündüz ikisi birlikte gerçekleşir.",
  },
  {
    id: "elektrik-devreleri",
    title: "Elektrik Devreleri",
    grade: 5,
    unit: "Elektrik Devre Elemanları",
    area: "Fiziksel Olaylar",
    visual: "devre",
    icon: Lightbulb,
    scene: "Tek pilli, tek ampullü basit bir devreye aynı türden ikinci bir ampul ardı ardına ekleniyor.",
    question: "Ampullerin parlaklığı nasıl değişir?",
    options: [
      { character: "elif", text: "İki ampul olunca devre güçlenir, ikisi de daha parlak yanar.", correct: false },
      {
        character: "can",
        text: "Pil sayısı aynı kaldığı için ampullerin parlaklığı azalır.",
        correct: true,
      },
      { character: "zeynep", text: "Hiçbir şey değişmez, ampuller aynı parlaklıkta yanar.", correct: false },
    ],
    hint: "Pil aynı kaldı. Aynı pastayı iki kişi paylaşırsa kişi başına düşen dilim nasıl değişir?",
    explanation:
      "Basit bir devrede pilin sağladığı enerji ampuller arasında paylaşılır. Pil sayısı sabitken ampul sayısı artarsa her ampule daha az enerji düşer ve parlaklık azalır. Ampul sayısı sabitken pil sayısı artırılırsa parlaklık artar.",
    misconception: "Devreye ampul eklemek enerji üretmez; eldeki enerjiyi daha çok ampule böler.",
  },
  {
    id: "isi-ve-sicaklik",
    title: "Isı ve Sıcaklık",
    grade: 6,
    unit: "Madde ve Isı",
    area: "Madde ve Doğası",
    visual: "buz",
    icon: Thermometer,
    scene: "Üç arkadaş avuçlarına birer buz parçası alıyor ve elleri üşüyor.",
    question: "Elimiz neden üşüyor?",
    options: [
      { character: "elif", text: "Buzdaki soğukluk elimize akıyor, o yüzden üşüyoruz.", correct: false },
      {
        character: "can",
        text: "Isı ve sıcaklık aynı şeydir; buzun ısısı düşük olduğu için üşüyoruz.",
        correct: false,
      },
      {
        character: "zeynep",
        text: "Isı sıcak olan elimizden soğuk olan buza aktarılıyor; elimizin sıcaklığı düşüyor.",
        correct: true,
      },
    ],
    hint: "Enerji hep sıcaklığı yüksek olandan düşük olana doğru aktarılır. Hangisi daha sıcak: elin mi, buz mu?",
    explanation:
      "Isı, sıcaklığı yüksek olan maddeden sıcaklığı düşük olan maddeye aktarılan enerjidir. Sıcaklık ise termometreyle ölçülen bir büyüklüktür. Buzu tuttuğumuzda ısı elimizden buza geçer; elimizin sıcaklığı düşer, buz ise ısı alarak erir. 'Soğuk' akan bir şey değildir.",
    misconception: "Isı ve sıcaklık aynı kavram değildir: ısı aktarılan enerjidir, sıcaklık ölçülen değerdir.",
  },
  {
    id: "ayin-evreleri",
    title: "Ay'ın Evreleri",
    grade: 5,
    unit: "Güneş, Dünya ve Ay",
    area: "Dünya ve Evren",
    visual: "ay",
    icon: Moon,
    scene: "Gökyüzünde Ay bazı geceler yuvarlak, bazı geceler ince bir hilal gibi görünüyor.",
    question: "Ay'ın görünümü neden değişiyor?",
    options: [
      {
        character: "elif",
        text: "Ay Dünya'nın etrafında dolanırken aydınlık yüzünün farklı kadarını görürüz.",
        correct: true,
      },
      { character: "can", text: "Dünya'nın gölgesi Ay'ın üzerine düşüp bir kısmını kapatıyor.", correct: false },
      { character: "zeynep", text: "Bulutlar Ay'ın bir kısmını örttüğü için öyle görünüyor.", correct: false },
    ],
    hint: "Hilal bulutsuz gecelerde de hilaldir, Ay tutulması ise çok seyrek olur. Ay"ın hep yarısı aydınlıksa biz onu neden farklı görürüz?",
    explanation:
      "Ay bir ışık kaynağı değildir; Güneş'ten aldığı ışığı yansıtır ve her zaman yarısı aydınlıktır. Ay, Dünya'nın etrafında dolanırken bu aydınlık yarının Dünya'dan görünen kısmı değişir. Yeni Ay, İlk Dördün, Dolunay ve Son Dördün ana evrelerdir.",
    misconception: "Dünya'nın gölgesi evreleri değil, yalnızca Ay tutulmasını oluşturur.",
  },
];

export type AnswerStep = "dogru" | "ipucu" | "yanlis";

/** İlk yanlışta ipucu verilir, ikinci yanlışta doğru cevap açıklanır. */
export function answerStep(correct: boolean, wrongSoFar: number): AnswerStep {
  if (correct) return "dogru";
  return wrongSoFar === 0 ? "ipucu" : "yanlis";
}

export function getCartoon(id: string): Cartoon | undefined {
  return cartoons.find((c) => c.id === id);
}
