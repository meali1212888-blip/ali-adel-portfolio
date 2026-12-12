/**
 * «ليه نضيع وقت» + علامات الاستفهام اللي بتظهر ورا بعضها.
 * العلامات نفسها بتتولد في lib/portfolio-motion (GSAP بتحرّكها واحدة واحدة).
 */
export default function WhySection() {
  return (
    <section className="sec why" id="why">
      <div className="cascade" id="cascade" aria-hidden="true" />
      <span className="wm wm1" aria-hidden="true">
        ؟
      </span>
      <span className="wm wm2" aria-hidden="true">
        ؟
      </span>
      <div className="col">
        <h2 className="whyline" id="whyline">
          ليه نضيع
          <br />
          <span className="why-end">
            وقت
            <span className="why-tail" aria-hidden="true" />
          </span>
        </h2>
      </div>
    </section>
  );
}
