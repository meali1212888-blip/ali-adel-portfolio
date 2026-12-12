import { TOOL_LABELS, TOOL_NAMES_LINE, ASSETS } from "@/lib/assets";
import { content } from "@/lib/content";
import { projectByKind, type Project } from "@/lib/projects";

/**
 * الفولدرات تحت الهيرو: كارت الأدوات + كارتين لكل مشروع.
 * كارتين المشروعين بيفتحوا الموقع الحقيقي في تاب جديد.
 */

const TONES: Record<string, [string, string, string, string]> = {
  watches: ["#ebddcd", "#c6ae97", "#fcf6ee", "#e8d8c7"],
  car: ["#dfe8df", "#acbfb2", "#f3f8f2", "#d9e5db"],
};

function FolderShell({ kind }: { kind: "watches" | "car" }) {
  const tones = TONES[kind];
  const fillId = "folder-" + kind;
  const flapId = "flap-" + kind;
  return (
    <svg className="folder-shell" aria-hidden="true" viewBox="0 0 336 168" preserveAspectRatio="none">
      <defs>
        <linearGradient id={fillId} x2="0" y2="1">
          <stop stopColor={tones[0]} />
          <stop offset="1" stopColor={tones[1]} />
        </linearGradient>
        <linearGradient id={flapId} x2=".18" y2="1">
          <stop stopColor={tones[2]} />
          <stop offset="1" stopColor={tones[3]} />
        </linearGradient>
      </defs>
      <path
        d="M1 48Q1 28 21 28H152Q168 28 178 17L186 9Q194 1 210 1H315Q335 1 335 21V145Q335 167 313 167H23Q1 167 1 145Z"
        fill={`url(#${fillId})`}
        stroke="#ffffff"
        strokeOpacity=".82"
      />
      <path
        d="M1 63Q1 43 23 43H125Q138 43 149 54L157 62Q166 71 183 71H314Q335 71 335 92V145Q335 167 313 167H23Q1 167 1 145Z"
        fill={`url(#${flapId})`}
        stroke="#ffffff"
        strokeOpacity=".84"
      />
    </svg>
  );
}

function ProjectCard({ card, project }: { card: (typeof content.folders)[number]; project: Project }) {
  return (
    <a
      className="fcard project"
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <FolderShell kind={project.kind} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={"fpreview " + (project.kind === "watches" ? "watch-cover" : "car-cover")}
        src={project.image}
        alt=""
      />
      <p className="fdesc">{card.sub}</p>
      <div className="flabel">{card.label}</div>
    </a>
  );
}

function ToolsCard({ label }: { label: string }) {
  return (
    <div className="fcard tools">
      <div className="ficons">
        {TOOL_LABELS.map((tool) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={tool.asset} src={ASSETS[tool.asset]} alt={tool.name} />
        ))}
      </div>
      <div className="flabel">{label}</div>
      <p className="ftoolnames">{TOOL_NAMES_LINE}</p>
    </div>
  );
}

export default function FolderCards({ projects }: { projects: Project[] }) {
  return (
    <section id="folders">
      <div className="folders-col" id="foldersCol">
        {content.folders.map((card) => {
          if (card.kind === "tools") {
            return <ToolsCard key={card.kind} label={card.label} />;
          }
          const project = projects.find((p) => p.kind === card.kind) ?? projectByKind(card.kind);
          if (!project) return null;
          return <ProjectCard key={card.kind} card={card} project={project} />;
        })}
      </div>
    </section>
  );
}
