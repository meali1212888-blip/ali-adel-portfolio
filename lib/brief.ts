/**
 * بناء رسالة الواتساب من الخانتين. نفس الشكل المعتمد بالظبط:
 * الإيميل (لو موجود) في سطر، وبعده الرسالة، والاتنين متشفّرين في رابط wa.me.
 */

export const BRIEF_HINT = "هيفتح واتساب بالرسالة جاهزة. الإرسال بإيدك.";
export const EMPTY_MESSAGE_HINT = "اكتب نبذة عن الموقع الأول.";
export const BAD_EMAIL_HINT = "اكتب إيميل صحيح أو سيب الخانة فاضية.";
export const COPIED_HINT = "الرسالة اتنسخت. الصقها في واتساب.";
export const DRAFT_HINT = "المسودة جاهزة، انسخها بإيدك.";

export const MAX_MESSAGE = 1600;
export const MAX_EMAIL = 254;

export function briefBody(email: string, message: string): string {
  const e = email.trim();
  const m = message.trim();
  return (e ? "الإيميل: " + e + "\n\n" : "") + m;
}

/** رابط wa.me النهائي، أو الرابط الأساسي لو مفيش رسالة. */
export function briefHref(base: string, body: string): string {
  if (!body) return base;
  return base + (base.indexOf("?") < 0 ? "?" : "&") + "text=" + encodeURIComponent(body);
}
