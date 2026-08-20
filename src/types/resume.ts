export const SECTION_KEYS = [
  "personal",
  "summary",
  "experience",
  "education",
  "skills",
  "projects",
  "certifications",
  "languages",
  "awards",
] as const;

export type SectionKey = (typeof SECTION_KEYS)[number];

export const TEMPLATE_IDS = [
  "modern",
  "classic",
  "executive",
  "developer",
  "japan-it",
  "japan-resume",
] as const;

export type TemplateId = (typeof TEMPLATE_IDS)[number];

export const RESUME_FONTS = [
  "inter",
  "geist",
  "ibm-plex",
  "lora",
  "source-serif",
  "georgia",
] as const;

export type ResumeFont = (typeof RESUME_FONTS)[number];

export const DENSITY_OPTIONS = ["compact", "normal", "spacious"] as const;

export type ResumeDensity = (typeof DENSITY_OPTIONS)[number];

export type ResumeStatus = "draft" | "published";

export interface PersonalInfo {
  fullName: string;
  nativeName: string;
  kanaName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  github: string;
  photoUrl: string;
  birthDate: string;
  gender: string;
  nationality: string;
  visaStatus: string;
  japaneseLevel: string;
  desiredLocations: string;
  relocation: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  employmentType: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface SkillItem {
  id: string;
  name: string;
  level: "beginner" | "intermediate" | "advanced" | "expert";
  category: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  description: string;
  technologies: string[];
  features: string;
  challenges: string;
  contribution: string;
  result: string;
  url: string;
  githubUrl: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  proficiency:
    | "elementary"
    | "limited"
    | "professional"
    | "full-professional"
    | "native";
  detail: string;
}

export interface AwardItem {
  id: string;
  name: string;
  organization: string;
  date: string;
  description: string;
}

export interface ResumeDesign {
  template: TemplateId;
  font: ResumeFont;
  fontSize: number;
  headingSize: number;
  primaryColor: string;
  lineHeight: number;
  sectionSpacing: number;
  pageMargin: number;
  density: ResumeDensity;
  atsFriendly: boolean;
}

export const TARGET_POSITIONS = [
  "Frontend Developer",
  "Backend Developer",
  "Full-Stack Developer",
  "Software Engineer",
  "Web Developer",
  "IT Engineer",
] as const;

export type TargetPosition = (typeof TARGET_POSITIONS)[number];

export const COMPANY_TYPES = [
  "Japanese IT Company",
  "Startup",
  "SIer",
  "Web Company",
  "Product Company",
  "Foreign Company",
] as const;

export type CompanyType = (typeof COMPANY_TYPES)[number];

export const EMPLOYMENT_TYPES = [
  "Full-time",
  "Part-time",
  "Internship",
  "Contract",
  "Freelance",
  "Volunteer",
] as const;

export interface ResumePreferences {
  targetPosition: string;
  companyType: string;
  jobDescription: string;
  showNativeName: boolean;
  showKanaName: boolean;
  showBirthDate: boolean;
  showGender: boolean;
  showNationality: boolean;
  showVisa: boolean;
}

export interface ResumeContent {
  personal: PersonalInfo;
  summary: string;
  selfPr: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  languages: LanguageItem[];
  awards: AwardItem[];
  sectionOrder: SectionKey[];
  hiddenSections: SectionKey[];
  preferences: ResumePreferences;
}

export interface Resume {
  id: string;
  userId: string;
  title: string;
  slug: string | null;
  template: TemplateId;
  status: ResumeStatus;
  isPublished: boolean;
  allowDownload: boolean;
  content: ResumeContent;
  design: ResumeDesign;
  createdAt: string;
  updatedAt: string;
}

export interface ResumeListItem {
  id: string;
  title: string;
  template: TemplateId;
  status: ResumeStatus;
  isPublished: boolean;
  slug: string | null;
  updatedAt: string;
  createdAt: string;
  fullName: string;
  professionalTitle: string;
}
