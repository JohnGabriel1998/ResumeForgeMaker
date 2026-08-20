import {
  CertificationsBody,
  ContactLine,
  EducationBody,
  ExperienceBody,
  LanguagesBody,
  ProjectsBody,
  SkillsWithLevels,
  SummaryBody,
  AwardsBody,
} from "@/components/resume/shared/content";
import { ResumeSection } from "@/components/resume/shared/section";
import { contactParts } from "@/components/resume/shared/helpers";
import { SECTION_LABELS } from "@/lib/resume/sections";
import type { TemplateProps } from "@/features/templates/types";
import type { SectionKey } from "@/types/resume";

const MAIN_SECTIONS: SectionKey[] = ["summary", "experience", "projects", "education", "awards"];
const SIDE_SECTIONS: SectionKey[] = ["skills", "certifications", "languages"];

export function DeveloperTemplate({ content, design, sections }: TemplateProps) {
  const { personal } = content;
  const ats = design.atsFriendly;
  const contacts = contactParts(personal);
  const main = MAIN_SECTIONS.filter((key) => sections.includes(key));
  const side = SIDE_SECTIONS.filter((key) => sections.includes(key));

  if (ats) {
    return (
      <div className="flex min-h-full flex-col">
        <header className="mb-[var(--resume-section-gap)]">
          <h1 className="text-[1.8em] font-semibold tracking-tight">
            {personal.fullName || "Your Name"}
          </h1>
          {personal.title ? <p className="mt-[0.15em] font-medium">{personal.title}</p> : null}
          <div className="mt-[0.4em] text-[0.92em]">
            <ContactLine content={content} />
          </div>
        </header>
        <div className="flex flex-col gap-[var(--resume-section-gap)]">
          {sections
            .filter((key) => key !== "personal")
            .map((key) => {
              const body = renderBody(key);
              if (!body) return null;
              return (
                <ResumeSection key={key} title={SECTION_LABELS[key]} accent>
                  {body}
                </ResumeSection>
              );
            })}
        </div>
      </div>
    );
  }

  return (
    <div className="grid min-h-[297mm] grid-cols-[72mm_minmax(0,1fr)]">
      <aside
        className="px-[var(--resume-margin)] py-[var(--resume-margin)] text-[0.95em] text-white"
        style={{ background: "var(--resume-color)" }}
      >
        {personal.photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={personal.photoUrl}
            alt=""
            className="mb-[1em] size-[5.2em] rounded-full object-cover ring-2 ring-white/30"
          />
        ) : null}
        <h1 className="text-[1.45em] leading-tight font-semibold">{personal.fullName || "Your Name"}</h1>
        {personal.title ? <p className="mt-[0.3em] text-white/80">{personal.title}</p> : null}
        {contacts.length > 0 ? (
          <div className="mt-[1.1em]">
            <p className="mb-[0.4em] text-[0.75em] font-semibold tracking-[0.14em] uppercase text-white/70">
              Contact
            </p>
            <ul className="space-y-[0.35em] break-words text-[0.86em] text-white/90">
              {contacts.map((item) => (
                <li key={item.label}>
                  {item.href ? <a href={item.href}>{item.label}</a> : item.label}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {side.map((key) => {
          const body = renderBody(key);
          if (!body) return null;
          return (
            <div key={key} className="mt-[1.15em]">
              <p className="mb-[0.4em] text-[0.75em] font-semibold tracking-[0.14em] uppercase text-white/70">
                {SECTION_LABELS[key]}
              </p>
              <div className="text-[0.9em] text-white/90">{body}</div>
            </div>
          );
        })}
      </aside>
      <div className="flex min-w-0 flex-col gap-[var(--resume-section-gap)] px-[var(--resume-margin)] py-[var(--resume-margin)]">
        {main.map((key) => {
          const body = renderBody(key);
          if (!body) return null;
          return (
            <ResumeSection key={key} title={SECTION_LABELS[key]} accent>
              {body}
            </ResumeSection>
          );
        })}
      </div>
    </div>
  );

  function renderBody(key: SectionKey) {
    switch (key) {
      case "summary":
        return <SummaryBody content={content} />;
      case "experience":
        return <ExperienceBody content={content} />;
      case "projects":
        return <ProjectsBody content={content} />;
      case "education":
        return <EducationBody content={content} />;
      case "skills":
        return <SkillsWithLevels content={content} />;
      case "certifications":
        return <CertificationsBody content={content} />;
      case "languages":
        return <LanguagesBody content={content} />;
      case "awards":
        return <AwardsBody content={content} />;
      default:
        return null;
    }
  }
}
