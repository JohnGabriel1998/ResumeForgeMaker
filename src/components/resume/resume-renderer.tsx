import { TemplateRenderer } from "@/components/resume/template-renderer";
import { getEffectiveDesign, getResumeFontClass } from "@/features/templates/design";
import { getVisibleSections } from "@/lib/resume/sections";
import { cn } from "@/lib/utils";
import type { ResumeRendererProps } from "@/features/templates/types";

export function ResumeRenderer({ resume, className }: ResumeRendererProps) {
  const design = getEffectiveDesign(resume.design);
  const sections = getVisibleSections(resume.content);
  const density =
    design.density === "compact" ? 0.92 : design.density === "spacious" ? 1.12 : 1;

  const bleed =
    !design.atsFriendly && (design.template === "developer" || design.template === "executive");

  return (
    <article
      className={cn(
        "resume-paper relative bg-white text-neutral-900 shadow-sm",
        getResumeFontClass(design.font),
        className,
      )}
      data-template={design.template}
      data-ats={design.atsFriendly ? "true" : "false"}
      style={{
        width: "210mm",
        minHeight: "297mm",
        padding: bleed ? 0 : "var(--resume-margin)",
        fontSize: `calc(${design.fontSize}pt * ${density})`,
        lineHeight: design.lineHeight,
        ["--resume-color" as string]: design.primaryColor,
        ["--resume-heading-size" as string]: `${design.headingSize}pt`,
        ["--resume-section-gap" as string]: `${design.sectionSpacing * density}px`,
        ["--resume-margin" as string]: `${design.pageMargin}mm`,
      }}
    >
      <TemplateRenderer content={resume.content} design={design} sections={sections} />
    </article>
  );
}
