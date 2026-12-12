/**
 * تحقق واحد مشترك بين الفورم في المتصفح و POST /api/contact.
 */

import { MAX_EMAIL, MAX_MESSAGE } from "./brief";

export type BriefInput = { email?: unknown; message?: unknown };
export type BriefErrors = Partial<Record<"email" | "message" | "form", string>>;

export type BriefResult =
  | { ok: true; data: { email: string; message: string } }
  | { ok: false; errors: BriefErrors };

// نفس المنطق اللي المتصفح بيستخدمه في input type=email، لكن صارم شوية.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateBrief(input: unknown): BriefResult {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, errors: { form: "الطلب مش مفهوم." } };
  }
  const { email, message } = input as BriefInput;
  const errors: BriefErrors = {};

  const e = typeof email === "string" ? email.trim() : "";
  const m = typeof message === "string" ? message.trim() : "";

  if (typeof email !== "undefined" && typeof email !== "string") {
    errors.email = "الإيميل لازم يكون نص.";
  } else if (e.length > MAX_EMAIL) {
    errors.email = "الإيميل طويل أكتر من اللازم.";
  } else if (e && !EMAIL_RE.test(e)) {
    errors.email = "الإيميل مش صحيح.";
  }

  if (typeof message !== "string") {
    errors.message = "الرسالة مطلوبة.";
  } else if (!m) {
    errors.message = "الرسالة فاضية.";
  } else if (m.length > MAX_MESSAGE) {
    errors.message = "الرسالة طويلة أكتر من اللازم (1600 حرف).";
  }

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, data: { email: e, message: m } };
}
