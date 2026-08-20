import {
  ContactLine,
  StandardSections,
} from "@/components/resume/shared/content";
import type { TemplateProps } from "@/features/templates/types";

export function ModernTemplate({ content, design, sections }: TemplateProps) {
  const { personal } = content;
  const ats = design.atsFriendly;

  return (
    <div className="flex min-h-full flex-col">
      <header
        className="mb-[var(--resume-section-gap)]"
        style={!ats ? { borderLeft: "3px solid var(--resume-color)", paddingLeft: "0.9em" } : undefined}
      >
        <h1 className="text-[1.85em] leading-tight font-semibold tracking-tight">
          {personal.fullName || "Your Name"}
        </h1>
        {personal.title ? (
          <p className="mt-[0.15em] text-[1.05em] font-medium" style={{ color: "var(--resume-color)" }}>
            {personal.title}
          </p>
        ) : null}
        <div className="mt-[0.45em] text-[0.92em] opacity-80">
          <ContactLine content={content} />
        </div>
      </header>
      <div className="flex flex-col gap-[var(--resume-section-gap)]">
        <StandardSections content={content} sections={sections} accentHeadings={!ats} />
      </div>
    </div>
  );
}
