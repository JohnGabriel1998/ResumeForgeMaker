import type { ResumeContent, ResumeDesign, SectionKey } from "@/types/resume";
import { createId } from "@/lib/id";

export function reorder<T>(items: T[], from: number, to: number): T[] {
  const next = [...items];
  const [moved] = next.splice(from, 1);
  if (moved === undefined) {
    return items;
  }
  next.splice(to, 0, moved);
  return next;
}

export function createExperience() {
  return {
    id: createId(),
    company: "",
    position: "",
    location: "",
    startDate: "",
    endDate: "",
    current: false,
    employmentType: "",
    description: "",
    achievements: [""],
    technologies: [],
  };
}

export function createEducation() {
  return {
    id: createId(),
    school: "",
    degree: "",
    field: "",
    location: "",
    startDate: "",
    endDate: "",
    current: false,
    description: "",
  };
}

export function createSkill() {
  return {
    id: createId(),
    name: "",
    level: "intermediate" as const,
    category: "Skills",
  };
}

export function createProject() {
  return {
    id: createId(),
    name: "",
    role: "",
    description: "",
    technologies: [],
    features: "",
    challenges: "",
    contribution: "",
    result: "",
    url: "",
    githubUrl: "",
  };
}

export function createCertification() {
  return {
    id: createId(),
    name: "",
    issuer: "",
    date: "",
    url: "",
  };
}

export function createLanguage() {
  return {
    id: createId(),
    name: "",
    proficiency: "professional" as const,
    detail: "",
  };
}

export function createAward() {
  return {
    id: createId(),
    name: "",
    organization: "",
    date: "",
    description: "",
  };
}

export type EditorSnapshot = {
  title: string;
  content: ResumeContent;
  design: ResumeDesign;
};

export type EditorSection = SectionKey;
