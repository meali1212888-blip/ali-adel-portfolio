import { afterLines } from "@/lib/content";

/** السطور القصيرة اللي بعد المشهد. */
export default function AfterSection() {
  return (
    <section className="sec after" id="after">
      <div className="col" id="aftercol">
        {afterLines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </section>
  );
}
