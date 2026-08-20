import { DEFAULT_DESIGN, DEFAULT_PREFERENCES, DEFAULT_SECTION_ORDER, createEmptyContent } from "@/lib/resume/defaults";
import type {
  Resume,
  ResumeContent,
  ResumeDesign,
  ResumeListItem,
  TemplateId,
} from "@/types/resume";

export type ResumeRow = {
  id: string;
  user_id: string;
  title: string;
  slug: string | null;
  template: string;
  status: "draft" | "published";
  is_published: boolean;
  allow_download: boolean;
  content: ResumeContent | null;
  design: ResumeDesign | null;
  created_at: string;
  updated_at: string;
};

export type ProfileRow = {
  id: string;
  full_name: string;
  email: string;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function normalizeContent(value: unknown): ResumeContent {
  const fallback = createEmptyContent();
  if (!isRecord(value)) {
    return fallback;
  }

  const personal = isRecord(value.personal) ? value.personal : {};

  return {
    personal: {
      fullName: String(personal.fullName ?? ""),
      nativeName: String(personal.nativeName ?? ""),
      kanaName: String(personal.kanaName ?? ""),
      title: String(personal.title ?? ""),
      email: String(personal.email ?? ""),
      phone: String(personal.phone ?? ""),
      location: String(personal.location ?? ""),
      website: String(personal.website ?? ""),
      linkedin: String(personal.linkedin ?? ""),
      github: String(personal.github ?? ""),
      photoUrl: String(personal.photoUrl ?? ""),
      birthDate: String(personal.birthDate ?? ""),
      gender: String(personal.gender ?? ""),
      nationality: String(personal.nationality ?? ""),
      visaStatus: String(personal.visaStatus ?? ""),
      japaneseLevel: String(personal.japaneseLevel ?? ""),
      desiredLocations: String(personal.desiredLocations ?? ""),
      relocation: String(personal.relocation ?? ""),
    },
    summary: String(value.summary ?? ""),
    selfPr: String(value.selfPr ?? ""),
    experience: Array.isArray(value.experience)
      ? (value.experience as ResumeContent["experience"]).map((item) => ({
          ...item,
          employmentType: item.employmentType ?? "",
          technologies: Array.isArray(item.technologies) ? item.technologies : [],
        }))
      : [],
    education: Array.isArray(value.education)
      ? (value.education as ResumeContent["education"]).map((item) => ({
          ...item,
          current: Boolean(item.current),
        }))
      : [],
    skills: Array.isArray(value.skills) ? (value.skills as ResumeContent["skills"]) : [],
    projects: Array.isArray(value.projects)
      ? (value.projects as ResumeContent["projects"]).map((item) => ({
          ...item,
          role: item.role ?? "",
          features: item.features ?? "",
          challenges: item.challenges ?? "",
          contribution: item.contribution ?? "",
          result: item.result ?? "",
          technologies: Array.isArray(item.technologies) ? item.technologies : [],
        }))
      : [],
    certifications: Array.isArray(value.certifications)
      ? (value.certifications as ResumeContent["certifications"])
      : [],
    languages: Array.isArray(value.languages)
      ? (value.languages as ResumeContent["languages"]).map((item) => ({
          ...item,
          detail: item.detail ?? "",
        }))
      : [],
    awards: Array.isArray(value.awards) ? (value.awards as ResumeContent["awards"]) : [],
    sectionOrder: Array.isArray(value.sectionOrder)
      ? (value.sectionOrder as ResumeContent["sectionOrder"])
      : [...DEFAULT_SECTION_ORDER],
    hiddenSections: Array.isArray(value.hiddenSections)
      ? (value.hiddenSections as ResumeContent["hiddenSections"])
      : [],
    preferences: {
      ...DEFAULT_PREFERENCES,
      ...(isRecord(value.preferences) ? (value.preferences as Partial<ResumeContent["preferences"]>) : {}),
    },
  };
}

export function normalizeDesign(value: unknown): ResumeDesign {
  if (!isRecord(value)) {
    return { ...DEFAULT_DESIGN };
  }

  return {
    template: (value.template as ResumeDesign["template"]) ?? DEFAULT_DESIGN.template,
    font: (value.font as ResumeDesign["font"]) ?? DEFAULT_DESIGN.font,
    fontSize: typeof value.fontSize === "number" ? value.fontSize : DEFAULT_DESIGN.fontSize,
    headingSize: typeof value.headingSize === "number" ? value.headingSize : DEFAULT_DESIGN.headingSize,
    primaryColor: typeof value.primaryColor === "string" ? value.primaryColor : DEFAULT_DESIGN.primaryColor,
    lineHeight: typeof value.lineHeight === "number" ? value.lineHeight : DEFAULT_DESIGN.lineHeight,
    sectionSpacing:
      typeof value.sectionSpacing === "number" ? value.sectionSpacing : DEFAULT_DESIGN.sectionSpacing,
    pageMargin: typeof value.pageMargin === "number" ? value.pageMargin : DEFAULT_DESIGN.pageMargin,
    density: (value.density as ResumeDesign["density"]) ?? DEFAULT_DESIGN.density,
    atsFriendly: Boolean(value.atsFriendly),
  };
}

export function mapResume(row: ResumeRow): Resume {
  const content = normalizeContent(row.content);
  const design = normalizeDesign(row.design);

  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    slug: row.slug,
    template: (row.template as TemplateId) || design.template,
    status: row.status,
    isPublished: row.is_published,
    allowDownload: row.allow_download,
    content,
    design: {
      ...design,
      template: (row.template as TemplateId) || design.template,
    },
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function mapResumeListItem(row: ResumeRow): ResumeListItem {
  const content = normalizeContent(row.content);

  return {
    id: row.id,
    title: row.title,
    template: (row.template as TemplateId) || "modern",
    status: row.status,
    isPublished: row.is_published,
    slug: row.slug,
    updatedAt: row.updated_at,
    createdAt: row.created_at,
    fullName: content.personal.fullName,
    professionalTitle: content.personal.title,
  };
}
