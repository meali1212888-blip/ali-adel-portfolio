import type { ToolAsset } from "./content";

/** أيقونات الأدوات (SVG) — ملفات حقيقية في public/assets عشان تفضل حادة على أي كثافة. */
export const ASSETS: Record<ToolAsset, string> = {
  next: "/assets/next.svg",
  github: "/assets/github.svg",
  caustics: "/assets/caustics.svg",
  chrome: "/assets/chrome.svg",
};

/** خلفية الرخام اللي بتظهر ورا الحرف. */
export const LETTER_MARBLE: Record<ToolAsset, string> = {
  next: "/assets/marble-next.svg",
  github: "/assets/marble-github.svg",
  caustics: "/assets/marble-caustics.svg",
  chrome: "/assets/marble-chrome.svg",
};

/** أسماء الأدوات اللي بتظهر في كارت الأدوات. */
export const TOOL_LABELS: { asset: ToolAsset; name: string }[] = [
  { asset: "next", name: "Next.js" },
  { asset: "caustics", name: "VS Code" },
  { asset: "chrome", name: "Figma" },
  { asset: "github", name: "GitHub" },
];

export const TOOL_NAMES_LINE = "Next.js  ·  VS Code  ·  Figma  ·  GitHub";
