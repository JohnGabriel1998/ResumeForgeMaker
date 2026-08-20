"use client";

import { AwardsForm } from "@/components/editor/forms/awards-form";
import { CertificationsForm } from "@/components/editor/forms/certifications-form";
import { EducationForm } from "@/components/editor/forms/education-form";
import { ExperienceForm } from "@/components/editor/forms/experience-form";
import { LanguagesForm } from "@/components/editor/forms/languages-form";
import { PersonalForm } from "@/components/editor/forms/personal-form";
import { ProjectsForm } from "@/components/editor/forms/projects-form";
import { SkillsForm } from "@/components/editor/forms/skills-form";
import { SummaryForm } from "@/components/editor/forms/summary-form";
import type { ResumeContent, SectionKey } from "@/types/resume";

export function SectionForm({
  section,
  content,
  revision,
  onChange,
  personalMode = "all",
}: {
  section: SectionKey;
  content: ResumeContent;
  revision: number;
  onChange: (content: ResumeContent | ((prev: ResumeContent) => ResumeContent)) => void;
  personalMode?: "all" | "basic" | "position";
}) {
  switch (section) {
    case "personal":
      return (
        <PersonalForm
          key={`${revision}-${personalMode}`}
          value={content.personal}
          preferences={content.preferences}
          revision={revision}
          mode={personalMode}
          onChange={(personal) => onChange((prev) => ({ ...prev, personal }))}
          onPreferencesChange={(preferences) => onChange((prev) => ({ ...prev, preferences }))}
        />
      );
    case "summary":
      return (
        <SummaryForm
          key={revision}
          summary={content.summary}
          selfPr={content.selfPr}
          revision={revision}
          onChange={(next) => onChange((prev) => ({ ...prev, ...next }))}
        />
      );
    case "experience":
      return (
        <ExperienceForm
          items={content.experience}
          onChange={(experience) => onChange((prev) => ({ ...prev, experience }))}
        />
      );
    case "education":
      return (
        <EducationForm
          items={content.education}
          onChange={(education) => onChange((prev) => ({ ...prev, education }))}
        />
      );
    case "skills":
      return (
        <SkillsForm items={content.skills} onChange={(skills) => onChange((prev) => ({ ...prev, skills }))} />
      );
    case "projects":
      return (
        <ProjectsForm
          items={content.projects}
          onChange={(projects) => onChange((prev) => ({ ...prev, projects }))}
        />
      );
    case "certifications":
      return (
        <CertificationsForm
          items={content.certifications}
          onChange={(certifications) => onChange((prev) => ({ ...prev, certifications }))}
        />
      );
    case "languages":
      return (
        <LanguagesForm
          items={content.languages}
          onChange={(languages) => onChange((prev) => ({ ...prev, languages }))}
        />
      );
    case "awards":
      return (
        <AwardsForm items={content.awards} onChange={(awards) => onChange((prev) => ({ ...prev, awards }))} />
      );
    default:
      return null;
  }
}
