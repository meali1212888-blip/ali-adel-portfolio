import { DockChatIcon, DockFolderIcon, DockGridIcon, DockMark } from "./icons";

/** شريط التنقّل الثابت فوق. كل عنصر لينك بيوصل لقسمه، واللوجو بيرجع لأول الصفحة. */
export default function Dock() {
  return (
    <>
    <nav className="quicknav" aria-label="أقسام الموقع">
      <a className="qlogo" href="#hero" aria-label="علي عادل">
        <DockMark />
      </a>
      <a href="#folders">
        <DockFolderIcon />
        <span>الشغل</span>
      </a>
      <a href="#story">
        <DockGridIcon />
        <span>الأدوات</span>
      </a>
      <a href="#contact">
        <DockChatIcon />
        <span>تواصل</span>
      </a>
    </nav>
    {/* رسالة الإنزال: تحت في النص، وبتختفي أول ما المستخدم ينزل */}
    <div className="scrollhint" id="scrollHint" aria-hidden="true">
      <span>انزل تشوف الشغل</span>
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d="M6 9.9 1 3.9h10z" fill="currentColor" />
      </svg>
    </div>
    </>
  );
}
