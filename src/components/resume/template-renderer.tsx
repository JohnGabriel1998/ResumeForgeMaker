import type { ReactNode } from "react";
import { ClassicTemplate } from "@/components/resume/templates/classic-template";
import { DeveloperTemplate } from "@/components/resume/templates/developer-template";
import { ExecutiveTemplate } from "@/components/resume/templates/executive-template";
import { JapanItTemplate } from "@/components/resume/templates/japan-it-template";
import { JapanResumeTemplate } from "@/components/resume/templates/japan-resume-template";
import { ModernTemplate } from "@/components/resume/templates/modern-template";
import type { TemplateProps } from "@/features/templates/types";
import type { TemplateId } from "@/types/resume";

const TEMPLATES: Record<TemplateId, (props: TemplateProps) => ReactNode> = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
  executive: ExecutiveTemplate,
  developer: DeveloperTemplate,
  "japan-it": JapanItTemplate,
  "japan-resume": JapanResumeTemplate,
};

export function TemplateRenderer(props: TemplateProps) {
  const Template = TEMPLATES[props.design.template] ?? ModernTemplate;
  return <Template {...props} />;
}
