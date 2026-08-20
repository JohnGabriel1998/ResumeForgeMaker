import type { Resume, ResumeContent, ResumeDesign, SectionKey } from "@/types/resume";

export interface TemplateProps {
  content: ResumeContent;
  design: ResumeDesign;
  sections: SectionKey[];
}

export interface ResumeRendererProps {
  resume: Pick<Resume, "content" | "design">;
  className?: string;
}
