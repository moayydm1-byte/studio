// One config per video. Change verses/scenes here; the template renders the rest.
export type Scene = {
  image: string;
  words: string[];
  translation: string;
  label: string;
  seconds: number;
};

export const quranVideo = {
  titleEn: "Allah swears by",
  titleEnGold: "the sun, the moon, the day and the night",
  titleAr: "يُقْسِمُ اللَّهُ",
  titleArGold: "بِالشَّمْسِ وَالْقَمَرِ",
  titleSeconds: 4,
  closingAr: "سُورَةُ الشَّمْسِ",
  closingEn: "Ash-Shams — The Sun",
  closingSeconds: 3.5,
  scenes: [
    {image: "assets/sun.jpg", words: ["وَالشَّمْسِ", "وَضُحَاهَا"], translation: "By the sun and its radiant light", label: "الشمس · 1", seconds: 4.5},
    {image: "assets/moon.jpg", words: ["وَالْقَمَرِ", "إِذَا", "تَلَاهَا"], translation: "By the moon as it follows it", label: "الشمس · 2", seconds: 4.5},
    {image: "assets/earth.jpg", words: ["وَالنَّهَارِ", "إِذَا", "جَلَّاهَا"], translation: "By the day as it reveals it", label: "الشمس · 3", seconds: 4.5},
    {image: "assets/galaxy.jpg", words: ["وَاللَّيْلِ", "إِذَا", "يَغْشَاهَا"], translation: "By the night as it covers it", label: "الشمس · 4", seconds: 4.5},
  ] as Scene[],
};

export const serviceVideo = {
  brand: "الباشري للخدمات",
  tagline: "خدماتك في القاهرة… من غير لف ودوران",
  points: [
    {title: "إرشاد ومتابعة", text: "نوجّهك خطوة بخطوة ونخلّص معاك المعاملة"},
    {title: "توثيقات ومستندات", text: "تجهيز الأوراق ومراجعتها قبل التقديم"},
    {title: "بطاقات صحية وتطعيمات", text: "مساعدة في الإجراءات والمواعيد"},
  ],
  cta: "راسلنا واتساب وخلي الباقي علينا",
};
