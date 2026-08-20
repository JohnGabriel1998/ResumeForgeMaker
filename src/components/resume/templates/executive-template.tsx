import {
  ContactLine,
  StandardSections,
} from "@/components/resume/shared/content";
import type { TemplateProps } from "@/features/templates/types";

export function ExecutiveTemplate({ content, design, sections }: TemplateProps) {
  const { personal } = content;
  const ats = design.atsFriendly;

  return (
    <div className="flex min-h-full flex-col">
      <header
        className={
          ats
            ? "mb-[var(--resume-section-gap)] border-b pb-[0.8em]"
            : "px-[var(--resume-margin)] py-[1.15em] text-white"
        }
        style={ats ? undefined : { background: "var(--resume-color)" }}
      >
        <h1 className="text-[1.95em] leading-tight font-semibold tracking-tight">
          {personal.fullName || "Your Name"}
        </h1>
        {personal.title ? (
          <p className={`mt-[0.2em] text-[1.05em] ${ats ? "font-medium" : "text-white/85"}`}>
            {personal.title}
          </p>
        ) : null}
        <div className={`mt-[0.55em] text-[0.9em] ${ats ? "opacity-80" : "text-white/80"}`}>
          <ContactLine content={content} />
        </div>
      </header>
      <div
        className={
          ats
            ? "flex flex-col gap-[var(--resume-section-gap)]"
            : "flex flex-col gap-[var(--resume-section-gap)] px-[var(--resume-margin)] pt-[1.1em] pb-[var(--resume-margin)]"
        }
      >
        <StandardSections content={content} sections={sections} accentHeadings />
      </div>
    </div>
  );
}
