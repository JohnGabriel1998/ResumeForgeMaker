import type { LucideIcon } from "lucide-react";
import {
  Award,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Languages,
  ListChecks,
  Medal,
  UserRound,
  AlignLeft,
} from "lucide-react";
import type { ResumeContent, SectionKey } from "@/types/resume";

export const SECTION_LABELS: Record<SectionKey, string> = {
  personal: "Personal",
  summary: "Summary",
  experience: "Experience",
  education: "Education",
  skills: "Skills",
  projects: "Projects",
  certifications: "Certifications",
  languages: "Languages",
  awards: "Awards",
};

export const SECTION_ICONS: Record<SectionKey, LucideIcon> = {
  personal: UserRound,
  summary: AlignLeft,
  experience: Briefcase,
  education: GraduationCap,
  skills: ListChecks,
  projects: FolderGit2,
  certifications: Medal,
  languages: Languages,
  awards: Award,
};

export const REQUIRED_SECTIONS: SectionKey[] = ["personal", "summary"];

export function isSectionVisible(
  content: ResumeContent,
  key: SectionKey,
): boolean {
  return !content.hiddenSections.includes(key);
}

export function getVisibleSections(content: ResumeContent): SectionKey[] {
  return content.sectionOrder.filter((key) => isSectionVisible(content, key));
}
