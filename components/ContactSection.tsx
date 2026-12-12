"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { contactCopy } from "@/lib/content";
import { WHATSAPP_URL, TIKTOK_URL } from "@/lib/site";
import {
  BAD_EMAIL_HINT,
  BRIEF_HINT,
  COPIED_HINT,
  DRAFT_HINT,
  EMPTY_MESSAGE_HINT,
  MAX_EMAIL,
  MAX_MESSAGE,
  briefBody,
  briefHref,
} from "@/lib/brief";
import { TikTokIcon, WhatsAppIcon } from "./icons";

/**
 * قسم التواصل: واتساب وتيك توك مباشرة، وبعدهم فورم بيجهّز الرسالة
 * ويفتح واتساب بيها. الإرسال بإيد الزائر زي ما هو.
 */
export default function ContactSection() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [note, setNote] = useState(BRIEF_HINT);
  const [draft, setDraft] = useState<string | null>(null);

  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const draftRef = useRef<HTMLTextAreaElement>(null);

  const body = briefBody(email, message);
  const href = briefHref(WHATSAPP_URL, body);

  useEffect(() => {
    if (draft !== null && draftRef.current) {
      draftRef.current.focus();
      draftRef.current.select();
    }
  }, [draft]);

  function resetError() {
    if (note === EMPTY_MESSAGE_HINT || note === BAD_EMAIL_HINT) setNote(BRIEF_HINT);
  }

  function onSendClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!emailRef.current?.checkValidity()) {
      event.preventDefault();
      setNote(BAD_EMAIL_HINT);
      emailRef.current?.focus();
      return;
    }
    if (!message.trim()) {
      event.preventDefault();
      setNote(EMPTY_MESSAGE_HINT);
      messageRef.current?.focus();
      return;
    }
    setNote(BRIEF_HINT);
    // نسخة للباك إند (اختيارية، مبتوقفش فتح واتساب ولا بتظهر للزائر).
    try {
      void fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: email.trim(), message: message.trim() }),
        keepalive: true,
      }).catch(() => {});
    } catch {
      /* لو الفيتش مش متاح، واتساب بيفتح عادي */
    }
  }

  async function onCopyClick() {
    const text = briefBody(email, message);
    if (!text) {
      setNote(EMPTY_MESSAGE_HINT);
      messageRef.current?.focus();
      return;
    }
    const showDraft = () => {
      setDraft(text);
      setNote(DRAFT_HINT);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        setNote(COPIED_HINT);
      } catch {
        showDraft();
      }
    } else {
      showDraft();
    }
  }

  return (
    <section className="sec contact" id="contact">
      <div className="col">
        <p className="kick" id="kick">
          {contactCopy.kick}
        </p>
        <h2 className="ctitle" id="ctitle">
          {contactCopy.titleLine1}
          <br />
          {contactCopy.titleLine2}
        </h2>

        <div className="direct" aria-label="تواصل مباشر">
          <a
            className="dlink wa"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            <span className="lbl">{contactCopy.whatsappLabel}</span>
            <span className="arw" aria-hidden="true">
              ↖
            </span>
          </a>
          <a className="dlink tt" href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
            <TikTokIcon />
            <span className="lbl">
              {contactCopy.tiktokLabel}
              <span className="hnd">{contactCopy.tiktokHandle}</span>
            </span>
            <span className="arw" aria-hidden="true">
              ↖
            </span>
          </a>
        </div>

        <p className="orline">{contactCopy.orLine}</p>

        <div className="inquiry" aria-label="جهّز رسالة عن مشروعك">
          <label>
            {contactCopy.emailLabel}
            <input
              id="briefEmail"
              ref={emailRef}
              type="email"
              dir="ltr"
              autoComplete="email"
              placeholder="you@example.com"
              maxLength={MAX_EMAIL}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                resetError();
              }}
            />
          </label>
          <label>
            {contactCopy.messageLabel}
            <textarea
              id="briefMessage"
              ref={messageRef}
              rows={2}
              maxLength={MAX_MESSAGE}
              placeholder={contactCopy.messagePlaceholder}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                resetError();
              }}
            />
          </label>
          <a
            className="cta"
            id="briefAction"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onSendClick}
          >
            <span id="ctatext">{contactCopy.sendLabel}</span>
            <span className="arw" aria-hidden="true">
              ↖
            </span>
          </a>
          <p className="note" id="note" role="status">
            {note}
          </p>
          <button type="button" className="copyalt" id="copyAlt" onClick={onCopyClick}>
            {contactCopy.copyAlt}
          </button>
          <textarea
            id="briefDraft"
            ref={draftRef}
            className="draft"
            aria-label="مسودة رسالتك"
            readOnly
            hidden={draft === null}
            value={draft ?? ""}
          />
        </div>
      </div>
    </section>
  );
}
