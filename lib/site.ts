/**
 * إعدادات الموقع العامة. القيم الجاية من متغيرات البيئة (شوف .env.example).
 * مفيش أي أسرار هنا: كلها قيم عامة بتتحط في الكود وقت البناء.
 */

/** رابط واتساب اللي كل أزرار التواصل بتفتحه. */
export const WHATSAPP_URL =
  process.env.NEXT_PUBLIC_WHATSAPP_URL?.trim() || "https://wa.me/0c9q";

/** رابط التيك توك. */
export const TIKTOK_URL =
  process.env.NEXT_PUBLIC_TIKTOK_URL?.trim() ||
  "https://www.tiktok.com/@aliadelvscode";
