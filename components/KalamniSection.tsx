"use client";

import { useSyncExternalStore } from "react";
import { content } from "@/lib/content";
import { ringAudio } from "@/lib/audio";

/** «كلّمني دلوقتي» + زرار الرنة اللي بيسكت ويشغّل. */
export default function KalamniSection() {
  const muted = useSyncExternalStore(
    ringAudio.subscribe,
    ringAudio.getMuted,
    ringAudio.getServerMuted,
  );

  return (
    <section className="sec kalamni" id="kalamni">
      <div className="kfield" id="kfield" aria-hidden="true" />
      <div className="col">
        <h2 className="kline" id="kline">
          {content.kalamni.line}
        </h2>
        <p className="ksub" id="ksub">
          {content.kalamni.sub}
        </p>
        <button
          className="ring-toggle"
          id="ringToggle"
          type="button"
          aria-pressed={muted}
          onClick={() => ringAudio.toggle()}
        >
          {muted ? "شغّل الرنة" : "وقّف الرنة"}
        </button>
      </div>
    </section>
  );
}
