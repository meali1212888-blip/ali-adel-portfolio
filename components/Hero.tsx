import { content } from "@/lib/content";
import { HERO_ART } from "@/lib/hero-art";

/** صورة الهيرو: الشكل الأصلي، أو صورة شخصية لو NEXT_PUBLIC_HERO_PHOTO متحدّد. */
export default function Hero() {
  const photo = process.env.NEXT_PUBLIC_HERO_PHOTO?.trim();

  return (
    <section id="hero">
      <div className="hero-card" id="heroCard">
        {photo ? (
          <div className="hero-photo" id="heroPhoto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo} alt="" />
          </div>
        ) : (
          <div
            className="hero-photo"
            id="heroPhoto"
            dangerouslySetInnerHTML={{ __html: HERO_ART }}
          />
        )}
        <h1 className="heroname">
          <span className="hl1" id="heroL1">
            {content.hero.line1}
          </span>
          <span className="hl2" id="heroL2">
            {content.hero.line2}
          </span>
        </h1>
        <a className="heroPill" id="heroPill" href="#contact">
          {content.hero.pill}
        </a>
      </div>
    </section>
  );
}
