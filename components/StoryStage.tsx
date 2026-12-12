import { Fragment, type CSSProperties } from "react";
import { ASSETS, LETTER_MARBLE } from "@/lib/assets";
import { content, type SentenceToken, type Tool } from "@/lib/content";

/**
 * المشهد اللي بيتحرّك مع السكرول: الجملة، المربّعات الأربعة، الخلايا،
 * أسماء الشغل، والسؤالين. كل الحركة بتتعمل في lib/portfolio-motion.
 */

function Tile({ tool, index }: { tool: Tool; index: number }) {
  const arabic = /[\u0600-\u06FF]/.test(tool.letter);
  const style = {
    "--letter-marble": `url("${LETTER_MARBLE[tool.asset]}")`,
  } as CSSProperties;

  return (
    <span className="tile" data-tile={index}>
      <span className="morph">
        <span className="qmover">
          <span className="face icon">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ASSETS[tool.asset]} alt="" draggable={false} />
          </span>
          <span className="face letter" style={style}>
            <b className={arabic ? "ar" : undefined}>{tool.letter}</b>
          </span>
        </span>
      </span>
    </span>
  );
}

function Token({ token }: { token: SentenceToken }) {
  if (typeof token === "object" && token !== null && "tile" in token) {
    const tool = content.tools[token.tile];
    return <Tile tool={tool} index={token.tile} />;
  }
  if (token === content.nameLatin) {
    return <b className="mark w">{token}</b>;
  }
  return <span className="w">{token}</span>;
}

export default function StoryStage() {
  return (
    <section id="story">
      <div className="stage" id="stage">
        <h2 className="panel statement" id="statement">
          {content.sentence.map((line, i) => (
            <span className="ln" key={i}>
              {line.map((token, k) => (
                <Fragment key={k}>
                  {k ? " " : null}
                  <Token token={token} />
                </Fragment>
              ))}
            </span>
          ))}
        </h2>

        <div className="panel caps" id="caps">
          {content.tools.map((tool) => (
            <article className="cap" key={tool.asset}>
              <div className="slot" />
              <p className="cap-label">{tool.caption}</p>
            </article>
          ))}
        </div>

        <div className="panel names" id="names">
          {content.tools.map((tool) => (
            <div className="nrow" key={tool.asset}>
              <div className="nslot" />
              <div className="ndef">
                <h3>{tool.def.word}</h3>
                <p>{tool.def.line}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="panel qs" id="qs">
          {content.questions.map((q, i) => (
            <div className="qrow" key={i}>
              <div className="qslot" />
              <h3 className="qword">
                <span className="pre">
                  <i>{q.prefix}</i>
                </span>
                <span className="qm">
                  <i>{q.text}</i>
                </span>
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
