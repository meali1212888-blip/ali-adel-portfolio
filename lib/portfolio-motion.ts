/**
 * حركة الصفحة كلها (GSAP + ScrollTrigger)، منقولة من النسخة المعتمدة زي ما هي.
 * كل قياس بيتم من الـ DOM الحقيقي، عشان الشكل يفضل نفسه على أي عرض.
 */

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ringAudio } from "./audio";
import { ASSETS } from "./assets";
import { content } from "./content";

type Box = { cx: number; cy: number; w: number };

export function initPortfolio(): () => void {
  if (typeof window === "undefined") return () => {};

  const stage = document.getElementById("stage") as HTMLElement;
  const story = document.getElementById("story") as HTMLElement;
  const stmt = document.getElementById("statement") as HTMLElement;
  const namesEl = document.getElementById("names") as HTMLElement;
  const qsEl = document.getElementById("qs") as HTMLElement;
  const cascadeEl = document.getElementById("cascade") as HTMLElement;
  const whyTail = document.querySelector(".why-tail") as HTMLElement;
  const kfield = document.getElementById("kfield") as HTMLElement;
  const quickNav = document.querySelector(".quicknav") as HTMLElement;
  const ringButton = document.getElementById("ringToggle") as HTMLButtonElement;

  if (!stage || !story || !stmt) return () => {};

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- تنظيف أي أثر من تشغيل سابق (StrictMode / HMR) ---------- */
  cascadeEl.innerHTML = "";
  whyTail.innerHTML = "";
  kfield.innerHTML = "";
  document.querySelectorAll("#caps .slot").forEach((slot) => {
    slot.innerHTML = "";
  });
  document.documentElement.classList.remove("reduced");

  /* ---------- عناصر المشهد ---------- */
  const tileEls = Array.from(
    document.querySelectorAll<HTMLElement>("#statement .tile"),
  ).sort((a, b) => Number(a.dataset.tile) - Number(b.dataset.tile));

  const tiles = tileEls.map((el) => {
    const morph = el.querySelector(".morph") as HTMLElement;
    const qmover = el.querySelector(".qmover") as HTMLElement;
    const icon = el.querySelector(".face.icon") as HTMLElement;
    const letter = el.querySelector(".face.letter") as HTMLElement;
    const glyph = letter.querySelector("b") as HTMLElement;
    return { el, morph, qmover, icon, letter, glyph };
  });

  const caps = Array.from(document.querySelectorAll<HTMLElement>("#caps .cap")).map((cap) => ({
    slot: cap.querySelector(".slot") as HTMLElement,
    label: cap.querySelector(".cap-label") as HTMLElement,
  }));

  const names = Array.from(document.querySelectorAll<HTMLElement>("#names .nrow")).map((row) => ({
    row,
    slot: row.querySelector(".nslot") as HTMLElement,
    def: row.querySelector(".ndef") as HTMLElement,
  }));

  const qs = Array.from(document.querySelectorAll<HTMLElement>("#qs .qrow")).map((row) => ({
    slot: row.querySelector(".qslot") as HTMLElement,
    word: row.querySelector(".qword") as HTMLElement,
    pre: row.querySelector(".pre") as HTMLElement,
    preI: row.querySelector(".pre i") as HTMLElement,
    qm: row.querySelector(".qm") as HTMLElement,
    qmI: row.querySelector(".qm i") as HTMLElement,
  }));

  /* ---------- علامات الاستفهام واللوب ---------- */
  [
    { right: -1.0, y: -0.12, count: 4 },
    { right: 3.5, y: 0.53, count: 8 },
    { right: 3.04, y: 1.16, count: 8 },
  ].forEach((row) => {
    for (let col = 0; col < row.count; col++) {
      const mark = document.createElement("span");
      mark.className = "cascade-mark";
      mark.textContent = "؟";
      mark.style.cssText = "--cx:" + (row.right - col) + ";--cy:" + row.y;
      cascadeEl.appendChild(mark);
    }
  });

  for (let qn = 0; qn < 8; qn++) {
    const qTailMark = document.createElement("span");
    qTailMark.textContent = "؟";
    whyTail.appendChild(qTailMark);
  }

  /* ---------- صور «كلّمني» المنتشرة ---------- */
  const KF: [string, number, number, number, number, number][] = [
    ["next", -100, -65, 31, 1.1, 1],
    ["caustics", 44, -69, 24, 0.65, 0],
    ["chrome", 106, -61, 30, 1.35, 1],
    ["github", -9, -67, 19, 0.55, 0],
    ["next", 0, 62, 20, 0.65, 0],
    ["caustics", -98, 47, 28, 1.1, 1],
    ["chrome", -47, 58, 17, 0.65, 0],
    ["github", 99, 42, 29, 0.8, 0],
  ];
  KF.forEach((f) => {
    const el = document.createElement("span");
    el.className = "kf " + (f[5] ? "front" : "back");
    el.style.left = "calc(50% + " + (f[1] - f[3] / 2) + "px * var(--s))";
    el.style.top = "calc(50% + " + (f[2] - f[3] / 2) + "px * var(--s))";
    el.style.width = "calc(" + f[3] + "px * var(--s))";
    el.style.height = "calc(" + f[3] + "px * var(--s))";
    el.setAttribute("data-d", String(f[4]));
    const im = document.createElement("img");
    im.src = ASSETS[f[0] as keyof typeof ASSETS];
    im.alt = "";
    el.appendChild(im);
    kfield.appendChild(el);
  });

  /* ---------- الشريط الثابت: يختفي لما عنوان كبير يعدّي من وراه ---------- */
  const navHeadlines = document.querySelectorAll(
    "#whyline, #kline, #ksub, #ringToggle, #ctitle",
  );
  let dockSpans: [number, number][] = [];
  let dockEdge = 0;
  let dockTop = 0;
  let dockHidden = false;
  let dockFrame = 0;
  let dockMeasureFrame = 0;

  function dockScroll() {
    // النوع في gsap بيعرّفها كسِتّر بس؛ فعليًا بترجّع البوزيشن لو نادتها من غير رقم.
    const read = ScrollTrigger.getScrollFunc(window) as unknown as () => number;
    return read();
  }
  function updateDock() {
    dockFrame = 0;
    const pos = dockScroll();
    const hide = dockSpans.some((span) => span[0] - pos < dockEdge && span[1] - pos > dockTop);
    if (hide === dockHidden) return;
    dockHidden = hide;
    if (hide && quickNav.contains(document.activeElement)) (document.activeElement as HTMLElement).blur();
    quickNav.classList.toggle("headline-passing", hide);
    quickNav.inert = hide;
  }
  function measureDock() {
    const pos = dockScroll();
    const bar = quickNav.getBoundingClientRect();
    dockTop = Math.floor(bar.top) - 5;
    dockEdge = Math.ceil(bar.bottom) + 19;
    dockSpans = Array.from(navHeadlines, (el) => {
      const rect = el.getBoundingClientRect();
      return [rect.top + pos - 7, rect.bottom + pos + 12] as [number, number];
    });
    updateDock();
    updateHint();
  }
  /* ---------- رسالة الإنزال: بتظهر في الأول وبتختفي بعد أول سكرول ---------- */
  const scrollHint = document.getElementById("scrollHint");
  const contactSection = document.getElementById("contact");
  let hintHidden = false;
  let hintRaised = false;
  function updateHint() {
    if (!scrollHint) return;
    const raised = dockScroll() < 90; // فوق زرار الهيرو لسه في الشاشة
    if (raised !== hintRaised) {
      hintRaised = raised;
      scrollHint.classList.toggle("up", raised);
    }
    const hidden = !!contactSection && contactSection.getBoundingClientRect().top < window.innerHeight - 8;
    if (hidden === hintHidden) return;
    hintHidden = hidden;
    scrollHint.classList.toggle("gone", hidden);
  }
  function tick() {
    updateDock();
    updateHint();
  }
  function onScroll() {
    if (!dockFrame) dockFrame = requestAnimationFrame(tick);
  }
  function scheduleDockMeasure() {
    if (dockMeasureFrame) return;
    dockMeasureFrame = requestAnimationFrame(() => {
      dockMeasureFrame = 0;
      measureDock();
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", scheduleDockMeasure, { passive: true });
  window.addEventListener("pageshow", scheduleDockMeasure, { passive: true });
  ScrollTrigger.addEventListener("refresh", scheduleDockMeasure);

  let dockLayout: ResizeObserver | null = null;
  if (window.ResizeObserver) {
    dockLayout = new ResizeObserver(scheduleDockMeasure);
    dockLayout.observe(document.body);
    navHeadlines.forEach((el) => dockLayout?.observe(el));
  }
  if (document.fonts) document.fonts.ready.then(scheduleDockMeasure);
  scheduleDockMeasure();

  /* ---------- الصوت: أول لمسة تفتحه ---------- */
  function unlockAudio(event: Event) {
    if (!event.isTrusted) return;
    const target = event.target as Node | null;
    if (target && ringButton && ringButton.contains(target)) return;
    ringAudio.init(true);
  }
  const unlockEvents = ["touchend", "pointerup", "click", "keydown", "wheel"];
  unlockEvents.forEach((type) => {
    window.addEventListener(type, unlockAudio, { capture: true, passive: true });
  });
  const onVisibility = () => {
    ringAudio.handleVisibility();
  };
  document.addEventListener("visibilitychange", onVisibility);

  /* ---------- مقاسات المشهد ---------- */
  const T = 9.2;

  function sizeStage() {
    const screenCap = (window.screen && window.screen.height) || 900;
    const h = Math.max(420, Math.min(window.innerHeight || 740, screenCap, 1200));
    stage.style.height = h + "px";
    story.style.height = Math.round(h * (T + 1)) + "px";
    const hc = document.getElementById("heroCard");
    if (hc) hc.style.height = Math.max(440, h - 24) + "px";
    return h;
  }

  sizeStage();

  function setRingInView(active: boolean) {
    ringAudio.setRingInView(active);
  }
  let ringTrigger: ScrollTrigger | null = null;
  function installRingTrigger() {
    ringTrigger = ScrollTrigger.create({
      trigger: "#kline",
      start: "top 94%",
      end: "bottom 6%",
      onToggle: (st) => {
        setRingInView(st.isActive);
      },
      onRefresh: (st) => {
        setRingInView(st.isActive);
      },
    });
  }

  /* ---------- تقليل الحركة: نفس المحتوى واقف ---------- */
  if (reduced) {
    document.documentElement.classList.add("reduced");
    tiles.forEach((tile, i) => {
      const img = document.createElement("img");
      img.src = ASSETS[content.tools[i].asset];
      img.alt = "";
      img.style.cssText = "width:100%;height:100%;border-radius:26%;display:block";
      caps[i].slot.appendChild(img);
    });
    qs.forEach((q) => {
      q.pre.style.opacity = "1";
      q.qm.style.opacity = "1";
    });
    installRingTrigger();

    const cleanupReduced = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", scheduleDockMeasure);
      window.removeEventListener("pageshow", scheduleDockMeasure);
      ScrollTrigger.removeEventListener("refresh", scheduleDockMeasure);
      unlockEvents.forEach((type) => {
        window.removeEventListener(type, unlockAudio, { capture: true } as EventListenerOptions);
      });
      document.removeEventListener("visibilitychange", onVisibility);
      dockLayout?.disconnect();
      ringTrigger?.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      cascadeEl.innerHTML = "";
      whyTail.innerHTML = "";
      kfield.innerHTML = "";
      document.documentElement.classList.remove("reduced");
    };
    return cleanupReduced;
  }

  gsap.registerPlugin(ScrollTrigger);

  const icons = tiles.map((t) => t.el);
  const morphs = tiles.map((t) => t.morph);
  const movers = tiles.map((t) => t.qmover);
  const words = Array.from(stmt.querySelectorAll<HTMLElement>(".w"));
  const defEls = names.map((n) => n.def);
  const qWords = qs.map((q) => q.word);
  const qBase = qs.map((q) => q.qm);
  const qPre = qs.map((q) => q.pre);

  const gx: number[] = [];
  const gy: number[] = [];
  const gsc: number[] = [];
  const lx: number[] = [];
  const ly: number[] = [];
  const lsc: number[] = [];
  const qx: number[] = [];
  const qy: number[] = [];
  const qsc: number[] = [];

  function center(el: HTMLElement): Box {
    const r = el.getBoundingClientRect();
    return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, w: r.width };
  }

  function measure() {
    const iw0 = window.innerWidth || 360;
    let sc = Math.min(iw0 / 430, (stage.clientHeight || 740) / 420, 2.4);
    sc = Math.max(1, sc);
    document.documentElement.style.setProperty("--s", sc.toFixed(4));
    namesEl.style.minHeight = Math.round(stage.clientHeight * 0.6) + "px";
    qsEl.style.minHeight = Math.round(stage.clientHeight * 0.58) + "px";
    qWords.forEach((w, i) => {
      w.style.fontSize = ((i === 0 ? 29 : 36) * sc).toFixed(2) + "px";
    });
    qs.forEach((q) => {
      q.pre.style.width = "auto";
      q.qm.style.width = "auto";
    });
    qs.forEach((q) => {
      q.pre.style.width = q.preI.getBoundingClientRect().width.toFixed(2) + "px";
      q.qm.style.width = q.qmI.getBoundingClientRect().width.toFixed(2) + "px";
    });

    gsap.set(icons, { x: 0, y: 0, scale: 1, rotation: 0 });
    gsap.set(morphs, { x: 0, y: 0, scale: 1 });
    gsap.set(movers, { x: 0, y: 0, scale: 1 });

    for (let i = 0; i < 4; i++) {
      const r = icons[i].getBoundingClientRect();
      const bw = icons[i].offsetWidth || r.width;
      const bcx = r.left + r.width / 2;
      const bcy = r.top + r.height / 2;
      const g = center(caps[i].slot);
      const n = center(names[i].slot);
      const s1 = g.w / bw;
      gx[i] = g.cx - bcx;
      gy[i] = g.cy - bcy;
      gsc[i] = s1;
      const s2 = n.w / g.w;
      lx[i] = (n.cx - g.cx) / s1;
      ly[i] = (n.cy - g.cy) / s1;
      lsc[i] = s2;
      if (i < 2) {
        const q = center(qs[i].slot);
        qx[i] = (q.cx - n.cx) / (s1 * s2);
        qy[i] = (q.cy - n.cy) / (s1 * s2);
        qsc[i] = q.w / n.w;
      }
    }

    const wl = document.getElementById("whyline");
    if (wl) {
      const base = 86 * sc;
      wl.style.fontSize = base.toFixed(2) + "px";
      const rng = document.createRange();
      const first = wl.firstChild;
      if (first && first.nodeType === Node.TEXT_NODE) rng.selectNode(first);
      else rng.selectNodeContents(wl);
      const rects = rng.getClientRects();
      let maxw = 0;
      for (let k = 0; k < rects.length; k++) if (rects[k].width > maxw) maxw = rects[k].width;
      const avail = (window.innerWidth || 360) - 26;
      if (maxw > avail) wl.style.fontSize = (base * (avail / maxw)).toFixed(2) + "px";
    }
  }
  measure();

  const master = gsap.timeline({
    scrollTrigger: {
      trigger: story,
      start: "top top",
      end: () => "+=" + Math.round(T * stage.clientHeight),
      scrub: 0.8,
      invalidateOnRefresh: true,
      onRefreshInit: measure,
    },
  });

  /* ---- الجملة تسيب، والمربّعات تاخد مكان الخلايا ---- */
  const capLabels = caps.map((cell) => cell.label);
  const c = gsap.timeline();
  c.fromTo(
    words,
    { opacity: 1 },
    { opacity: 0, duration: 0.2, ease: "power1.out", immediateRender: false },
    0,
  );
  icons.forEach((el, i) => {
    c.to(
      el,
      {
        x: () => gx[i],
        y: () => gy[i],
        scale: () => gsc[i],
        duration: 1,
        ease: "power2.inOut",
      },
      0.24 + 0.035 * i,
    );
  });
  c.to(capLabels, { opacity: 1, duration: 0.4, stagger: 0.06, ease: "power2.out" }, 1.35);
  master.add(c.timeScale(c.duration() / 1.25), 0.3);

  /* ---- الخلايا تنقلب لأربع حروف ---- */
  const g = gsap.timeline();
  g.to(capLabels, { opacity: 0, duration: 0.11 }, 0);
  tiles.forEach((t, i) => {
    const r = 0.12 + 0.075 * i;
    g.fromTo(
      morphs[i],
      { x: 0, y: 0, scale: 1 },
      {
        x: () => lx[i],
        y: () => ly[i],
        scale: () => lsc[i],
        duration: 0.65,
        ease: "back.out(1.15)",
        immediateRender: false,
      },
      r,
    );
    g.fromTo(
      t.icon,
      { opacity: 1, rotationY: 0 },
      { opacity: 0, rotationY: -85, duration: 0.22, ease: "power2.in", immediateRender: false },
      r + 0.18,
    );
    g.fromTo(
      t.letter,
      { opacity: 0, rotationY: 85 },
      { opacity: 1, rotationY: 0, duration: 0.32, ease: "power3.out", immediateRender: false },
      r + 0.34,
    );
  });
  g.fromTo(
    tiles[3].glyph,
    { opacity: 0, scale: 0.3, y: -35 },
    { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "back.out(1.5)", immediateRender: false },
    0.69,
  );
  g.fromTo(
    defEls,
    { opacity: 0, x: 24 },
    { opacity: 1, x: 0, duration: 0.4, stagger: 0.075, ease: "power3.out", immediateRender: false },
    1.025,
  );
  master.add(g.timeScale(g.duration() / 0.9), 2.1);

  master.to({}, { duration: 1.15 }, 3.9);

  /* ---- حرفين ياخدوا السؤالين ---- */
  const w = gsap.timeline();
  w.to(
    [icons[2], icons[3], names[3].row],
    { opacity: 0, duration: 0.25, ease: "power2.out", immediateRender: false },
    0,
  );
  w.to(defEls, { opacity: 0, duration: 0.25, immediateRender: false }, 0);
  [0, 1].forEach((i, k) => {
    const r = 0.29 + 0.08 * k;
    w.fromTo(
      movers[i],
      { x: 0, y: 0, scale: 1 },
      {
        x: () => qx[i],
        y: () => qy[i],
        scale: () => qsc[i],
        duration: 0.85,
        ease: "power2.inOut",
        immediateRender: false,
      },
      r,
    );
  });
  w.fromTo(
    qBase,
    { clipPath: "inset(0% 100% 0% 0%)", opacity: 0 },
    { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 0.7, stagger: 0.25, ease: "none", immediateRender: false },
    1.25,
  );
  w.to({}, { duration: 1 }, 1.1);
  master.add(w.timeScale(w.duration() / 1.8), 5.7);

  /* ---- البادئات ---- */
  const v = gsap.timeline();
  v.fromTo(
    qPre,
    { clipPath: "inset(0% 100% 0% 0%)", opacity: 0 },
    { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 1, stagger: 0.2, ease: "power1.inOut", immediateRender: false },
  );
  master.add(v.timeScale(v.duration() / 0.65), 8);
  master.to({}, { duration: 0.55 }, 8.65);

  /* ---------- الأقسام بعد المشهد ---------- */
  (
    [
      ["why", ".whyline"],
      ["after", "#aftercol p"],
      ["contact", ".kick"],
      ["contact", ".ctitle"],
      ["contact", ".direct"],
      ["contact", ".orline"],
      ["contact", ".cta"],
      ["contact", ".note"],
    ] as [string, string][]
  ).forEach(([id, selector]) => {
    const root = document.getElementById(id);
    if (!root) return;
    const els = Array.from(root.querySelectorAll(selector));
    if (!els.length) return;
    gsap.from(els, {
      opacity: 0,
      y: 26,
      duration: 1.1,
      stagger: 0.09,
      ease: "power2.out",
      scrollTrigger: { trigger: root, start: "top 84%", once: true },
    });
  });

  gsap.to([document.querySelector(".wm1"), document.querySelector(".wm2")], {
    yPercent: (i: number) => (i ? -9 : 13),
    ease: "none",
    scrollTrigger: { trigger: "#why", start: "top bottom", end: "bottom top", scrub: 0.6 },
  });

  const cascadeMarks = gsap.utils.toArray<HTMLElement>(".cascade-mark");
  const tailMarks = gsap.utils.toArray<HTMLElement>(".why-tail span");
  const tailOffset = [7, 17, 30, 46, 59];
  const tailCuts = [0, 1, 2, 4, 6, 8];
  const cascade = gsap.timeline({ paused: true, repeat: -1 });
  [0.14, 0.58, 1.02, 1.46, 1.9].forEach((step, beat) => {
    cascade.call(() => ringAudio.playPop(), undefined, step);
    cascade.to(
      cascadeMarks.slice(beat * 4, beat * 4 + 4),
      { opacity: 0.76, scale: 1, y: 0, duration: 0.22, stagger: 0.04, ease: "power2.out" },
      step,
    );
    cascade.to(
      tailMarks.slice(tailCuts[beat], tailCuts[beat + 1]),
      { opacity: 1, scale: 1, y: 0, duration: 0.18, stagger: 0.035, ease: "power2.out" },
      step,
    );
    cascade.to(
      ".why-end",
      {
        x: () => {
          const wl = document.getElementById("whyline") as HTMLElement;
          return (tailOffset[beat] / 86) * parseFloat(getComputedStyle(wl).fontSize);
        },
        duration: 0.22,
        ease: "power1.out",
      },
      step,
    );
  });
  cascade.to(cascadeMarks.concat(tailMarks), { opacity: 0, duration: 0.42, ease: "power1.inOut" }, 3.12);
  cascade.to(".why-end", { x: 0, duration: 0.48, ease: "power1.inOut" }, 3.12);

  let cascadeInView = false;
  function manageCascade(active: boolean) {
    if (cascadeInView === active) return;
    cascadeInView = active;
    if (active && !document.hidden) cascade.restart();
    else cascade.pause(0, true);
  }
  ScrollTrigger.create({
    trigger: "#whyline",
    start: "top 92%",
    end: "bottom 7%",
    onToggle: (st) => {
      manageCascade(st.isActive);
    },
    onRefresh: (st) => {
      manageCascade(st.isActive);
    },
  });
  const onVisibilityCascade = () => {
    if (document.hidden) cascade.pause(0, true);
    else if (cascadeInView) cascade.restart();
  };
  document.addEventListener("visibilitychange", onVisibilityCascade);

  /* ---------- الفولدرات وسطر الختام ---------- */
  gsap.from("#folders .fcard", {
    opacity: 0,
    y: 30,
    duration: 1.05,
    stagger: 0.1,
    ease: "power2.out",
    scrollTrigger: { trigger: "#folders", start: "top 88%", once: true },
  });
  gsap.from("#kalamni .kline, #kalamni .ksub", {
    opacity: 0,
    y: 26,
    duration: 1.1,
    stagger: 0.1,
    ease: "power2.out",
    scrollTrigger: { trigger: "#kalamni", start: "top 82%", once: true },
  });

  Array.from(document.querySelectorAll<HTMLElement>("#kfield .kf")).forEach((el) => {
    const d = parseFloat(el.getAttribute("data-d") || "1") || 1;
    gsap.fromTo(
      el,
      { y: 10 * d },
      {
        y: -10 * d,
        ease: "none",
        scrollTrigger: { trigger: "#kalamni", start: "top bottom", end: "bottom top", scrub: 0.7 },
      },
    );
  });

  installRingTrigger();

  function onResize() {
    sizeStage();
    ScrollTrigger.refresh();
  }
  window.addEventListener("resize", onResize, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }

  /* ---------- تنظيف عند الخروج ---------- */
  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", scheduleDockMeasure);
    window.removeEventListener("pageshow", scheduleDockMeasure);
    window.removeEventListener("resize", onResize);
    ScrollTrigger.removeEventListener("refresh", scheduleDockMeasure);
    unlockEvents.forEach((type) => {
      window.removeEventListener(type, unlockAudio, { capture: true } as EventListenerOptions);
    });
    document.removeEventListener("visibilitychange", onVisibility);
    document.removeEventListener("visibilitychange", onVisibilityCascade);
    dockLayout?.disconnect();
    cascade.kill();
    master.kill();
    ScrollTrigger.getAll().forEach((t) => t.kill());
    gsap.globalTimeline.clear();
    cascadeEl.innerHTML = "";
    whyTail.innerHTML = "";
    kfield.innerHTML = "";
    quickNav.classList.remove("headline-passing");
    quickNav.inert = false;
  };
}
