import type { ReactNode } from "react";
import { SECTION_LABELS } from "@/lib/resume/sections";
import {
  contactParts,
  dateLabel,
  groupSkills,
  LANGUAGE_LEVELS,
  monthLabel,
  SKILL_LEVELS,
} from "@/components/resume/shared/helpers";
import { BulletList, EntryTitle, ResumeSection } from "@/components/resume/shared/section";
import type { ResumeContent, SectionKey } from "@/types/resume";

export function ContactLine({ content, separator = " · " }: { content: ResumeContent; separator?: string }) {
  const parts = contactParts(content.personal);
  if (parts.length === 0) {
    return null;
  }

  return (
    <p>
      {parts.map((part, index) => (
        <span key={`${part.label}-${index}`}>
          {index > 0 ? separator : null}
          {part.href ? (
            <a href={part.href} className="underline-offset-2 hover:underline">
              {part.label}
            </a>
          ) : (
            part.label
          )}
        </span>
      ))}
    </p>
  );
}

export function SummaryBody({ content }: { content: ResumeContent }) {
  if (!content.summary.trim()) return null;
  return <p>{content.summary}</p>;
}

export function ExperienceBody({ content }: { content: ResumeContent }) {
  if (content.experience.length === 0) return null;
  return (
    <div className="space-y-[0.85em]">
      {content.experience.map((item) => (
        <article key={item.id} className="break-inside-avoid">
          <EntryTitle
            title={item.position || "Role"}
            subtitle={[item.company, item.location].filter(Boolean).join(" · ")}
            meta={dateLabel(item.startDate, item.endDate, item.current)}
          />
          {item.description ? <p className="opacity-90">{item.description}</p> : null}
          <BulletList items={item.achievements} />
        </article>
      ))}
    </div>
  );
}

export function EducationBody({ content }: { content: ResumeContent }) {
  if (content.education.length === 0) return null;
  return (
    <div className="space-y-[0.75em]">
      {content.education.map((item) => (
        <article key={item.id} className="break-inside-avoid">
          <EntryTitle
            title={[item.degree, item.field].filter(Boolean).join(" in ") || item.school}
            subtitle={[item.school, item.location].filter(Boolean).join(" · ")}
            meta={dateLabel(item.startDate, item.endDate)}
          />
          {item.description ? <p className="opacity-90">{item.description}</p> : null}
        </article>
      ))}
    </div>
  );
}

export function SkillsBody({ content }: { content: ResumeContent }) {
  if (content.skills.length === 0) return null;
  const grouped = groupSkills(content.skills);
  return (
    <div className="space-y-[0.45em]">
      {Object.entries(grouped).map(([category, skills]) => (
        <p key={category}>
          <span className="font-semibold">{category}: </span>
          {skills.map((skill) => skill.name).join(" · ")}
        </p>
      ))}
    </div>
  );
}

export function SkillsWithLevels({ content }: { content: ResumeContent }) {
  if (content.skills.length === 0) return null;
  const grouped = groupSkills(content.skills);
  return (
    <div className="space-y-[0.65em]">
      {Object.entries(grouped).map(([category, skills]) => (
        <div key={category}>
          <p className="mb-[0.2em] font-semibold">{category}</p>
          <ul className="space-y-[0.1em]">
            {skills.map((skill) => (
              <li key={skill.id} className="flex justify-between gap-3">
                <span>{skill.name}</span>
                <span className="opacity-70">{SKILL_LEVELS[skill.level]}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function ProjectsBody({ content }: { content: ResumeContent }) {
  if (content.projects.length === 0) return null;
  return (
    <div className="space-y-[0.8em]">
      {content.projects.map((item) => (
        <article key={item.id} className="break-inside-avoid">
          <EntryTitle
            title={item.name}
            subtitle={item.technologies.filter(Boolean).join(" · ")}
          />
          {item.role ? <p className="text-[0.92em] opacity-90">{item.role}</p> : null}
          {item.description ? <p>{item.description}</p> : null}
          {item.features ? <p>{item.features}</p> : null}
          {item.contribution ? <p>{item.contribution}</p> : null}
          {item.result ? <p>{item.result}</p> : null}
          <p className="mt-[0.15em] opacity-80">
            {item.url ? (
              <a href={item.url} className="hover:underline">
                {item.url.replace(/^https?:\/\//, "")}
              </a>
            ) : null}
            {item.url && item.githubUrl ? " · " : null}
            {item.githubUrl ? (
              <a href={item.githubUrl} className="hover:underline">
                GitHub
              </a>
            ) : null}
          </p>
        </article>
      ))}
    </div>
  );
}

export function CertificationsBody({ content }: { content: ResumeContent }) {
  if (content.certifications.length === 0) return null;
  return (
    <div className="space-y-[0.45em]">
      {content.certifications.map((item) => (
        <article key={item.id} className="break-inside-avoid">
          <EntryTitle
            title={item.name}
            subtitle={item.issuer}
            meta={monthLabel(item.date)}
          />
        </article>
      ))}
    </div>
  );
}

export function LanguagesBody({ content }: { content: ResumeContent }) {
  if (content.languages.length === 0) return null;
  return (
    <ul className="space-y-[0.15em]">
      {content.languages.map((item) => (
        <li key={item.id} className="flex justify-between gap-3">
          <span>{item.name}{item.detail ? ` (${item.detail})` : ""}</span>
          <span className="opacity-75">{LANGUAGE_LEVELS[item.proficiency]}</span>
        </li>
      ))}
    </ul>
  );
}

export function AwardsBody({ content }: { content: ResumeContent }) {
  if (content.awards.length === 0) return null;
  return (
    <div className="space-y-[0.6em]">
      {content.awards.map((item) => (
        <article key={item.id} className="break-inside-avoid">
          <EntryTitle
            title={item.name}
            subtitle={item.organization}
            meta={monthLabel(item.date)}
          />
          {item.description ? <p>{item.description}</p> : null}
        </article>
      ))}
    </div>
  );
}

const BODIES: Record<Exclude<SectionKey, "personal">, (props: { content: ResumeContent }) => ReactNode> = {
  summary: SummaryBody,
  experience: ExperienceBody,
  education: EducationBody,
  skills: SkillsBody,
  projects: ProjectsBody,
  certifications: CertificationsBody,
  languages: LanguagesBody,
  awards: AwardsBody,
};

export function StandardSections({
  content,
  sections,
  accentHeadings = false,
}: {
  content: ResumeContent;
  sections: SectionKey[];
  accentHeadings?: boolean;
}) {
  return (
    <>
      {sections
        .filter((key) => key !== "personal")
        .map((key) => {
          const Body = BODIES[key];
          if (!Body) return null;
          const body = Body({ content });
          if (!body) return null;
          return (
            <ResumeSection key={key} title={SECTION_LABELS[key]} accent={accentHeadings}>
              {body}
            </ResumeSection>
          );
        })}
    </>
  );
}
