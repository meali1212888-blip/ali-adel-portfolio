/**
 * الصوت: رنة متكرّرة بتشتغل وقسم «كلّمني» في الشاشة،
 * وصوت صغير مع كل علامة استفهام في اللوب.
 *
 * قواعد المتصفح: مفيش صوت قبل أول لمسة من الزائر. الصوتين بيتحمّلوا بعد أول لمسة،
 * والزرار بيسكت/يشغّل الرنة ويفضل فاكر الاختيار في نفس التاب.
 */

const STORAGE_KEY = "ali-ring-muted";

type Listener = () => void;

class RingAudio {
  private ctx: AudioContext | null = null;
  private ringBuffer: AudioBuffer | null = null;
  private questionBuffer: AudioBuffer | null = null;
  private ringSource: AudioBufferSourceNode | null = null;
  private questionSource: AudioBufferSourceNode | null = null;
  private lastPop = -Infinity;
  private ringInView = false;
  private muted = false;
  private loading = false;
  private listeners = new Set<Listener>();

  constructor() {
    if (typeof window !== "undefined") {
      try {
        this.muted = window.sessionStorage.getItem(STORAGE_KEY) === "1";
      } catch {
        /* التخزين ممكن يكون مقفول */
      }
    }
  }

  /* ---------- ربط مع React ---------- */
  subscribe = (listener: Listener) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  getMuted = () => this.muted;

  getServerMuted = () => false;

  private emit() {
    this.listeners.forEach((l) => l());
  }

  get label() {
    return this.muted ? "شغّل الرنة" : "وقّف الرنة";
  }

  /* ---------- التحميل والتشغيل ---------- */
  private loadBuffers() {
    const ctx = this.ctx;
    if (!ctx || this.loading) return;
    this.loading = true;
    const load = (url: string) =>
      fetch(url)
        .then((res) => res.arrayBuffer())
        .then((buf) => ctx.decodeAudioData(buf));

    load("/audio/ring.m4a")
      .then((buffer) => {
        this.ringBuffer = buffer;
        this.syncRing();
      })
      .catch(() => {});

    load("/audio/pop.wav")
      .then((buffer) => {
        this.questionBuffer = buffer;
      })
      .catch(() => {});
  }

  init(gesture: boolean) {
    if (typeof window === "undefined") return;
    if (document.hidden) return;
    try {
      if (!this.ctx) {
        const Ctor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return;
        this.ctx = new Ctor();
        this.ctx.addEventListener("statechange", this.syncRing);
        this.loadBuffers();
      }
      if (gesture && this.ctx.state !== "running") {
        this.ctx.resume().then(this.syncRing, () => {});
      } else {
        this.syncRing();
      }
    } catch {
      /* المتصفح مش مدّي صوت: الصفحة بتفضل شغالة عادي */
    }
  }

  stopRing() {
    if (!this.ringSource) return;
    const source = this.ringSource;
    this.ringSource = null;
    try {
      source.stop();
    } catch {
      /* اتحذف خلاص */
    }
  }

  syncRing = () => {
    const ctx = this.ctx;
    if (
      !this.ringInView ||
      document.hidden ||
      this.muted ||
      !this.ringBuffer ||
      !ctx ||
      ctx.state !== "running" ||
      this.questionSource
    ) {
      this.stopRing();
      return;
    }
    if (this.ringSource) return;
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    source.buffer = this.ringBuffer;
    source.loop = true;
    gain.gain.value = 0.29;
    source.connect(gain);
    gain.connect(ctx.destination);
    source.onended = () => {
      source.disconnect();
      gain.disconnect();
    };
    this.ringSource = source;
    source.start();
  };

  setRingInView(active: boolean) {
    if (active === this.ringInView) return;
    this.ringInView = active;
    if (active && !this.muted) this.init(false);
    else this.syncRing();
  }

  playPop = () => {
    const ctx = this.ctx;
    if (
      !this.questionBuffer ||
      !ctx ||
      ctx.state !== "running" ||
      document.hidden ||
      this.ringSource ||
      this.questionSource ||
      ctx.currentTime - this.lastPop < 0.32
    ) {
      return;
    }
    this.lastPop = ctx.currentTime;
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    this.questionSource = source;
    source.buffer = this.questionBuffer;
    gain.gain.value = 0.24;
    source.connect(gain);
    gain.connect(ctx.destination);
    source.onended = () => {
      source.disconnect();
      gain.disconnect();
      if (this.questionSource === source) this.questionSource = null;
      this.syncRing();
    };
    source.start(0, 0.8);
  };

  toggle() {
    this.muted = !this.muted;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, this.muted ? "1" : "0");
    } catch {
      /* مش مشكلة */
    }
    this.emit();
    if (!this.muted) this.init(true);
    else this.stopRing();
  }

  handleVisibility = () => {
    if (document.hidden && this.questionSource) {
      try {
        this.questionSource.stop();
      } catch {
        /* اتحذف خلاص */
      }
    }
    this.syncRing();
  };
}

export const ringAudio = new RingAudio();
