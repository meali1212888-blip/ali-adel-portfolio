/**
 * كل نصوص الصفحة في مكان واحد: الجملة، الأدوات، الأسئلة، الهيرو، الفولدرات، والختام.
 * ده نفس المحتوى اللي كان في البلوك المعتمد، منقول زي ما هو.
 */

export type ToolAsset = "next" | "github" | "caustics" | "chrome";

export type Tool = {
  asset: ToolAsset;
  caption: string;
  letter: string;
  def: { word: string; line: string };
};

export type Question = { tile: number; prefix: string; text: string };

/** توكن في الجملة: نص عادي، أو مربّع (tile) بيتحرك في المشهد. */
export type SentenceToken = string | { tile: number };

export type FolderKind = "tools" | "watches" | "car";

export type FolderCardContent = {
  kind: FolderKind;
  label: string;
  sub?: string;
};

export type Content = {
  nameLatin: string;
  sentence: SentenceToken[][];
  tools: Tool[];
  questions: Question[];
  hero: { line1: string; line2: string; pill: string };
  folders: FolderCardContent[];
  kalamni: { line: string; sub: string };
};

export const content: Content = {
  nameLatin: "ALI",
  sentence: [
    ["أنا", "ALI", { tile: 0 }, "بصمّم", "مواقع"],
    ["لعرض", "المنتجات", { tile: 1 }],
    ["بتفاصيل", { tile: 2 }, "واضحة،"],
    ["وصفحات", { tile: 3 }, "سهلة"],
    ["في", "التصفّح."],
  ],
  tools: [
    {
      asset: "next",
      caption: "بناء صفحات الويب",
      letter: "A",
      def: { word: "أدوات", line: "بصمّم الواجهة وبكتب الكود." },
    },
    {
      asset: "github",
      caption: "حفظ نسخ الكود",
      letter: "L",
      def: { word: "إطلاق", line: "بنشر الموقع عشان الناس تفتحه." },
    },
    {
      asset: "caustics",
      caption: "كتابة وتعديل الكود",
      letter: "I",
      def: { word: "تكاملات", line: "بوصل الموقع بخدمات زي الدفع والحجز." },
    },
    {
      asset: "chrome",
      caption: "تصميم شكل الموقع",
      letter: "ع",
      def: { word: "عربي", line: "النص والأزرار من اليمين للشمال." },
    },
  ],
  questions: [
    { tile: 0, prefix: "بنبني\u00a0", text: "إيـــــه؟" },
    { tile: 1, prefix: "و", text: "إزاي" },
  ],
  hero: {
    line1: "عـــلـــي",
    line2: "عـــادل",
    pill: "سيبلي رسالة",
  },
  folders: [
    { kind: "tools", label: "الأدوات اللي بشتغل بيها" },
    { kind: "watches", label: "موقع الساعات", sub: "عرض الساعات وتفاصيلها" },
    { kind: "car", label: "موقع العربية", sub: "تصميم موقع لبورشه 911 GT3 RS" },
  ],
  kalamni: { line: "كلّمني دلوقتي", sub: "ونحط النقط عالحروف." },
};

/** السطور اللي بعد المشهد. */
export const afterLines = [
  "ببدأ بالصور والتفاصيل اللي الناس محتاجة تشوفها.",
  "برتب الصفحات عشان كل حاجة تبقى سهلة تتلاقى.",
  "وبجرب التصفّح قبل ما الموقع ينزل.",
];

/** نصوص قسم التواصل. */
export const contactCopy = {
  kick: "تواصل مع علي عادل",
  titleLine1: "بتفكر في موقع؟",
  titleLine2: "احكيلي عنه.",
  whatsappLabel: "كلّمني على واتساب",
  tiktokLabel: "تيك توك",
  tiktokHandle: "@aliadelvscode",
  orLine: "أو ابعت رسالة من هنا",
  emailLabel: "الإيميل",
  messageLabel: "احكيلي عن موقعك",
  messagePlaceholder: "الموقع لمين، ومحتاج يعرض إيه؟",
  sendLabel: "ابعت على واتساب",
  copyAlt: "انسخ الرسالة بدل ما تفتح واتساب",
};
