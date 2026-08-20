import type { ReactNode } from "react";
import {
  ContactLine,
  ProjectsBody,
  SummaryBody,
} from "@/components/resume/shared/content";
import {
  dateLabel,
  groupSkills,
  monthLabel,
  SKILL_LEVELS,
} from "@/components/resume/shared/helpers";
import { BulletList, EntryTitle, ResumeSection } from "@/components/resume/shared/section";
import type { TemplateProps } from "@/features/templates/types";
import type { LanguageItem, ResumeContent, SectionKey } from "@/types/resume";

const LABELS: Record<Exclude<SectionKey, "personal">, string> = {
  summary: "職務要約",
  skills: "スキル",
  certifications: "資格",
  experience: "職務経歴",
  projects: "プロジェクト",
  education: "学歴",
  languages: "語学",
  awards: "受賞歴",
};

const LANGUAGE_LABELS: Record<LanguageItem["proficiency"], string> = {
  elementary: "Basic",
  limited: "Conversational",
  professional: "Business",
  "full-professional": "Fluent",
  native: "Native",
};

function yearMonth(value: string) {
  if (!value) return "";
  const [year, month] = value.split("-");
  return month ? `${year}.${month}` : year;
}

function periodLabel(start: string, end: string, current = false) {
  const from = yearMonth(start);
  const to = current ? "Present" : yearMonth(end);
  if (!from && !to) return "";
  if (!from) return to;
  if (!to) return from;
  return `${from} – ${to}`;
}

function SkillsSheet({ content }: { content: ResumeContent }) {
  if (content.skills.length === 0) return null;
  const grouped = groupSkills(content.skills);
  return (
    <div className="space-y-[0.28em]">
      {Object.entries(grouped).map(([category, skills]) => (
        <p key={category}>
          <span className="font-semibold">{category}: </span>
          {skills.map((skill) => `${skill.name} (${SKILL_LEVELS[skill.level]})`).join(", ")}
        </p>
      ))}
    </div>
  );
}

function ExperienceSheet({ content }: { content: ResumeContent }) {
  if (content.experience.length === 0) return null;
  return (
    <div className="space-y-[0.85em]">
      {content.experience.map((item) => (
        <article key={item.id} className="break-inside-avoid">
          <EntryTitle
            title={item.position || "Role"}
            subtitle={[item.company, item.location].filter(Boolean).join(" / ")}
            meta={periodLabel(item.startDate, item.endDate, item.current) || dateLabel(item.startDate, item.endDate, item.current)}
          />
          {item.description ? <p>{item.description}</p> : null}
          <BulletList items={item.achievements} />
        </article>
      ))}
    </div>
  );
}

function EducationSheet({ content }: { content: ResumeContent }) {
  if (content.education.length === 0) return null;
  return (
    <div className="space-y-[0.7em]">
      {content.education.map((item) => (
        <article key={item.id} className="break-inside-avoid">
          <EntryTitle
            title={[item.degree, item.field].filter(Boolean).join(" in ") || item.school}
            subtitle={[item.school, item.location].filter(Boolean).join(" / ")}
            meta={periodLabel(item.startDate, item.endDate) || dateLabel(item.startDate, item.endDate)}
          />
          {item.description ? <p>{item.description}</p> : null}
        </article>
      ))}
    </div>
  );
}

function CertificationsSheet({ content }: { content: ResumeContent }) {
  if (content.certifications.length === 0) return null;
  return (
    <ul className="space-y-[0.2em]">
      {content.certifications.map((item) => (
        <li key={item.id} className="break-inside-avoid">
          <span className="font-semibold">{item.name}</span>
          {item.issuer ? <span> — {item.issuer}</span> : null}
          {item.date ? <span> ({yearMonth(item.date) || monthLabel(item.date)})</span> : null}
        </li>
      ))}
    </ul>
  );
}

function AwardsSheet({ content }: { content: ResumeContent }) {
  if (content.awards.length === 0) return null;
  return (
    <div className="space-y-[0.55em]">
      {content.awards.map((item) => (
        <article key={item.id} className="break-inside-avoid">
          <EntryTitle
            title={item.name}
            subtitle={item.organization}
            meta={item.date ? yearMonth(item.date) : undefined}
          />
          {item.description ? <p>{item.description}</p> : null}
        </article>
      ))}
    </div>
  );
}

function LanguagesSheet({ content }: { content: ResumeContent }) {
  if (content.languages.length === 0) return null;
  return (
    <p>
      {content.languages
        .map((item) => `${item.name} (${LANGUAGE_LABELS[item.proficiency]})`)
        .join("  ·  ")}
    </p>
  );
}

const BODIES: Record<Exclude<SectionKey, "personal">, (content: ResumeContent) => ReactNode> = {
  summary: (content) => <SummaryBody content={content} />,
  skills: (content) => <SkillsSheet content={content} />,
  certifications: (content) => <CertificationsSheet content={content} />,
  experience: (content) => <ExperienceSheet content={content} />,
  projects: (content) => <ProjectsBody content={content} />,
  education: (content) => <EducationSheet content={content} />,
  languages: (content) => <LanguagesSheet content={content} />,
  awards: (content) => <AwardsSheet content={content} />,
};

export function JapanItTemplate({ content, design, sections }: TemplateProps) {
  const { personal } = content;
  const prefs = content.preferences ?? {
    targetPosition: "Software Engineer",
    companyType: "",
    jobDescription: "",
    showNativeName: true,
    showKanaName: true,
    showBirthDate: false,
    showGender: false,
    showNationality: false,
    showVisa: false,
  };
  const ats = design.atsFriendly;

  return (
    <div className="flex min-h-full flex-col">
      <header
        className="mb-[var(--resume-section-gap)] pb-[0.7em]"
        style={{
          borderBottom: ats ? "2px solid #111111" : "3px double var(--resume-color)",
        }}
      >
        <p className="mb-[0.55em] text-[0.78em] font-semibold tracking-[0.18em]">職務経歴書</p>
        <h1 className="text-[1.7em] leading-tight font-semibold tracking-tight">
          {prefs.showNativeName && personal.nativeName ? personal.nativeName : personal.fullName || "Your Name"}
        </h1>
        {prefs.showKanaName && personal.kanaName ? (
          <p className="text-[0.92em] opacity-80">{personal.kanaName}</p>
        ) : null}
        {personal.title ? (
          <p
            className="mt-[0.12em] text-[1.02em] font-medium"
            style={ats ? undefined : { color: "var(--resume-color)" }}
          >
            {personal.title}
          </p>
        ) : null}
        <div className="mt-[0.4em] text-[0.9em]">
          <ContactLine content={content} separator="  |  " />
        </div>
      </header>

      <div className="flex flex-col gap-[var(--resume-section-gap)]">
        {sections
          .filter((key) => key !== "personal")
          .map((key) => {
            const body = BODIES[key]?.(content);
            if (!body) return null;
            return (
              <ResumeSection key={key} title={LABELS[key]} accent uppercase={false}>
                {body}
              </ResumeSection>
            );
          })}
      </div>
    </div>
  );
}
