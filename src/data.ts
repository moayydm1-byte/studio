// One config per video. Change verses/scenes here; the template renders the rest.
export type Scene = {
  image: string;
  words: string[];
  translation: string;
  label: string;
  seconds: number;
};

export const quranVideo = {
  music: "music/calm.mp3",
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
  music: "music/upbeat.mp3",
  brand: "الباشري للخدمات",
  tagline: "خدماتك في القاهرة… من غير لف ودوران",
  problemTitle: "تايه في إجراءات القاهرة؟",
  problemPoints: ["أوراق ناقصة ومشاوير كتيرة", "مواعيد ملخبطة وانتظار طويل", "ما عارف تبدأ من وين"],
  problemNote: "إحنا بنرتب لك الطريق من أول خطوة",
  points: [
    {title: "إرشاد ومتابعة", text: "نوجّهك خطوة بخطوة ونخلّص معاك المعاملة",
     bullets: ["نراجع وضعك ونحدد المطلوب بالضبط", "نتابع معاك لحد ما معاملتك تخلص", "كلام واضح من غير تعقيد"]},
    {title: "توثيقات ومستندات", text: "تجهيز الأوراق ومراجعتها قبل التقديم",
     bullets: ["مراجعة الأوراق قبل ما تتحرك", "ننبهك بأي نقص من بدري", "نجهز ملفك مرتب وجاهز للتقديم"]},
    {title: "بطاقات صحية وتطعيمات", text: "مساعدة في الإجراءات والمواعيد",
     bullets: ["نرتب لك المواعيد المناسبة", "نوضح لك المطلوب قبل ما تحضر", "نتابع معاك لحد الاستلام"]},
  ],
  howTitle: "بنشتغل معاك كيف؟",
  steps: [
    {title: "راسلنا", text: "قول لنا محتاج شنو في رسالة واحدة"},
    {title: "نرتب المطلوب", text: "نقول لك الأوراق والخطوات بالترتيب"},
    {title: "نتابع للنهاية", text: "نفضل معاك لحد ما معاملتك تخلص"},
  ],
  whyTitle: "ليه الباشري؟",
  whyPoints: ["متابعة أول بأول، ما بنسيبك في النص", "كلام واضح من أول يوم", "خدمة قريبة من أهلنا السودانيين في القاهرة"],
  cta: "راسلنا واتساب وخلي الباقي علينا",
};
