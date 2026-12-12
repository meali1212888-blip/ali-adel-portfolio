import { DockChatIcon, DockFolderIcon, DockGridIcon, DockMark } from "./icons";

/** شريط التنقّل الثابت فوق. كل عنصر لينك بيوصل لقسمه، واللوجو بيرجع لأول الصفحة. */
export default function Dock() {
  return (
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
  );
}
