import type {
  ResumeContent,
  ResumeDesign,
  ResumePreferences,
  SectionKey,
  TemplateId,
} from "@/types/resume";

export const DEFAULT_SECTION_ORDER: SectionKey[] = [
  "personal",
  "summary",
  "experience",
  "education",
  "skills",
  "projects",
  "certifications",
  "languages",
  "awards",
];

export const JAPAN_RESUME_SECTION_ORDER: SectionKey[] = [
  "personal",
  "summary",
  "experience",
  "skills",
  "projects",
  "education",
  "certifications",
  "languages",
  "awards",
];

export const JAPAN_IT_SECTION_ORDER: SectionKey[] = [
  "personal",
  "summary",
  "skills",
  "certifications",
  "experience",
  "projects",
  "education",
  "languages",
  "awards",
];

export function getTemplateSectionOrder(template: TemplateId): SectionKey[] {
  if (template === "japan-it") {
    return [...JAPAN_IT_SECTION_ORDER];
  }
  if (template === "japan-resume") {
    return [...JAPAN_RESUME_SECTION_ORDER];
  }
  return [...DEFAULT_SECTION_ORDER];
}

export function getTemplateDesignDefaults(template: TemplateId): Partial<ResumeDesign> {
  if (template === "japan-it") {
    return {
      template,
      font: "ibm-plex",
      primaryColor: "#1E3A5F",
      atsFriendly: true,
      fontSize: 10,
      headingSize: 12,
      lineHeight: 1.42,
      sectionSpacing: 14,
      pageMargin: 18,
      density: "normal",
    };
  }

  if (template === "japan-resume") {
    return {
      template,
      font: "ibm-plex",
      primaryColor: "#1E3A5F",
      atsFriendly: false,
      fontSize: 9.5,
      headingSize: 11,
      lineHeight: 1.38,
      sectionSpacing: 10,
      pageMargin: 12,
      density: "compact",
    };
  }

  return { template };
}

export function withTemplateContent(template: TemplateId, content: ResumeContent): ResumeContent {
  return {
    ...content,
    sectionOrder: getTemplateSectionOrder(template),
  };
}

export const DEFAULT_DESIGN: ResumeDesign = {
  template: "modern",
  font: "inter",
  fontSize: 10,
  headingSize: 13,
  primaryColor: "#0F172A",
  lineHeight: 1.45,
  sectionSpacing: 16,
  pageMargin: 18,
  density: "normal",
  atsFriendly: false,
};

export const DEFAULT_PREFERENCES: ResumePreferences = {
  targetPosition: "Software Engineer",
  companyType: "",
  jobDescription: "",
  showNativeName: true,
  showKanaName: true,
  showBirthDate: false,
  showGender: false,
  showNationality: false,
  showVisa: false,
};

export function createEmptyContent(): ResumeContent {
  return {
    personal: {
      fullName: "",
      nativeName: "",
      kanaName: "",
      title: "",
      email: "",
      phone: "",
      location: "",
      website: "",
      linkedin: "",
      github: "",
      photoUrl: "",
      birthDate: "",
      gender: "",
      nationality: "",
      visaStatus: "",
      japaneseLevel: "",
      desiredLocations: "",
      relocation: "",
    },
    summary: "",
    selfPr: "",
    experience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
    languages: [],
    awards: [],
    sectionOrder: [...DEFAULT_SECTION_ORDER],
    hiddenSections: ["awards"],
    preferences: { ...DEFAULT_PREFERENCES },
  };
}

export const TEMPLATE_META: Record<
  ResumeDesign["template"],
  { name: string; description: string; bestFor: string }
> = {
  modern: {
    name: "Modern",
    description: "Minimal SaaS layout with clear hierarchy and generous spacing.",
    bestFor: "Product, design, and startup roles",
  },
  classic: {
    name: "Classic",
    description: "Traditional corporate structure with conservative typography.",
    bestFor: "Finance, consulting, and operations",
  },
  executive: {
    name: "Executive",
    description: "Premium two-tone layout for senior and leadership profiles.",
    bestFor: "Leadership and specialist roles",
  },
  developer: {
    name: "Developer",
    description: "Technical layout that emphasizes projects, stack, and GitHub.",
    bestFor: "Software engineering roles",
  },
  "japan-it": {
    name: "Japan IT",
    description:
      "ATS-ready corporate CV for Japanese IT hiring. Single column, standard headings, skills and certifications first.",
    bestFor: "SIer, product, and in-house IT roles in Japan",
  },
  "japan-resume": {
    name: "Japan Resume",
    description:
      "Japanese レジュメ layout used by recruiters: profile, education and work tables, 職務要約, and 自己PR.",
    bestFor: "Japanese job sites and professional applications in Japan",
  },
};

export const FONT_OPTIONS: { id: ResumeDesign["font"]; label: string }[] = [
  { id: "inter", label: "Inter" },
  { id: "geist", label: "Geist" },
  { id: "ibm-plex", label: "IBM Plex Sans" },
  { id: "lora", label: "Lora" },
  { id: "source-serif", label: "Source Serif" },
  { id: "georgia", label: "Georgia" },
];

export const COLOR_PRESETS = [
  "#0F172A",
  "#1E3A5F",
  "#0F766E",
  "#7C2D12",
  "#3730A3",
  "#171717",
  "#1D4ED8",
  "#9F1239",
];
