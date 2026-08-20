import { ContactLine, StandardSections } from "@/components/resume/shared/content";
import type { TemplateProps } from "@/features/templates/types";

export function ClassicTemplate({ content, sections }: TemplateProps) {
  const { personal } = content;

  return (
    <div className="flex min-h-full flex-col text-center">
      <header className="mb-[var(--resume-section-gap)] border-b-2 border-current pb-[0.75em]">
        <h1 className="text-[1.9em] leading-tight font-bold tracking-wide uppercase">
          {personal.fullName || "Your Name"}
        </h1>
        {personal.title ? (
          <p className="mt-[0.2em] text-[1.02em] tracking-wide">{personal.title}</p>
        ) : null}
        <div className="mt-[0.5em] text-[0.9em]">
          <ContactLine content={content} separator="  |  " />
        </div>
      </header>
      <div className="flex flex-col gap-[var(--resume-section-gap)] text-left">
        <StandardSections content={content} sections={sections} accentHeadings />
      </div>
    </div>
  );
}
