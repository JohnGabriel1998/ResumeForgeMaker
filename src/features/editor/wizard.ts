import type { SectionKey, TemplateId } from "@/types/resume";

export type WizardStepId =
  | "personal"
  | "title"
  | "summary"
  | "experience"
  | "skills"
  | "projects"
  | "education"
  | "languages"
  | "credentials"
  | "japanese"
  | "ats"
  | "job"
  | "review"
  | "pdf";

export interface WizardStep {
  id: WizardStepId;
  number: string;
  label: string;
  hint?: string;
  section?: SectionKey;
  sections?: SectionKey[];
  panel: "edit" | "analysis" | "preview";
  skippable: boolean;
}

export const WIZARD_STEPS: WizardStep[] = [
  { id: "personal", number: "01", label: "Basic Info", section: "personal", panel: "edit", skippable: false },
  { id: "summary", number: "02", label: "Summary", section: "summary", panel: "edit", skippable: false },
  { id: "experience", number: "03", label: "Experience", section: "experience", panel: "edit", skippable: false },
  { id: "skills", number: "04", label: "Skills", section: "skills", panel: "edit", skippable: false },
  { id: "projects", number: "05", label: "Projects", section: "projects", panel: "edit", skippable: true },
  { id: "education", number: "06", label: "Education", section: "education", panel: "edit", skippable: true },
  { id: "languages", number: "07", label: "Languages", section: "languages", panel: "edit", skippable: true },
  { id: "japanese", number: "08", label: "Japanese Check", panel: "analysis", skippable: true },
  { id: "ats", number: "09", label: "ATS Check", panel: "analysis", skippable: true },
  { id: "job", number: "10", label: "Job Match", panel: "analysis", skippable: true },
  { id: "review", number: "11", label: "Final Review", panel: "analysis", skippable: false },
];

export const JAPAN_RESUME_WIZARD_STEPS: WizardStep[] = [
  { id: "personal", number: "01", label: "基本情報", hint: "Basic information", section: "personal", panel: "edit", skippable: false },
  { id: "title", number: "02", label: "希望職種", hint: "Desired position", section: "personal", panel: "edit", skippable: false },
  { id: "summary", number: "03", label: "職務要約 / 自己PR", hint: "Professional summary / self-PR", section: "summary", panel: "edit", skippable: false },
  { id: "experience", number: "04", label: "職務経歴", hint: "Work / internship experience", section: "experience", panel: "edit", skippable: false },
  { id: "skills", number: "05", label: "スキル", hint: "Technical skills", section: "skills", panel: "edit", skippable: false },
  { id: "projects", number: "06", label: "プロジェクト", hint: "Development projects", section: "projects", panel: "edit", skippable: true },
  { id: "education", number: "07", label: "学歴", hint: "Education", section: "education", panel: "edit", skippable: true },
  {
    id: "credentials",
    number: "08",
    label: "資格・語学",
    hint: "Certifications & languages",
    section: "certifications",
    sections: ["certifications", "languages"],
    panel: "edit",
    skippable: true,
  },
  { id: "japanese", number: "09", label: "日本語チェック", hint: "Japanese / business-language check", panel: "analysis", skippable: true },
  { id: "job", number: "10", label: "求人票とのマッチング", hint: "Job description matching", panel: "analysis", skippable: true },
  { id: "ats", number: "11", label: "ATSチェック", hint: "ATS / readability check", panel: "analysis", skippable: true },
  { id: "review", number: "12", label: "最終確認", hint: "Final recruiter review", panel: "analysis", skippable: false },
  { id: "pdf", number: "13", label: "PDFプレビュー", hint: "Preview → Download", panel: "preview", skippable: false },
];

export function getWizardSteps(template?: TemplateId): WizardStep[] {
  if (template === "japan-resume") {
    return JAPAN_RESUME_WIZARD_STEPS;
  }
  return WIZARD_STEPS;
}
