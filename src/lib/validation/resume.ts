import { z } from "zod";
import { DENSITY_OPTIONS, RESUME_FONTS, TEMPLATE_IDS } from "@/types/resume";

const optionalText = z.string();

const optionalUrl = z
  .string()
  .refine(
    (value) => value === "" || /^https?:\/\//i.test(value) || /^www\./i.test(value),
    "Enter a valid URL",
  );

const optionalEmail = z
  .string()
  .refine(
    (value) => value === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    "Enter a valid email address",
  );

export const personalSchema = z.object({
  fullName: z.string().min(1, "Full name is required").max(120),
  nativeName: z.string().max(120).default(""),
  kanaName: z.string().max(120).default(""),
  title: z.string().max(120),
  email: optionalEmail,
  phone: optionalText,
  location: optionalText,
  website: optionalUrl,
  linkedin: optionalUrl,
  github: optionalUrl,
  photoUrl: optionalUrl,
  birthDate: optionalText.default(""),
  gender: optionalText.default(""),
  nationality: optionalText.default(""),
  visaStatus: optionalText.default(""),
  japaneseLevel: optionalText.default(""),
  desiredLocations: optionalText.default(""),
  relocation: optionalText.default(""),
});

export const experienceItemSchema = z.object({
  id: z.string(),
  company: z.string().min(1, "Company is required").max(120),
  position: z.string().min(1, "Position is required").max(120),
  location: optionalText,
  startDate: optionalText,
  endDate: optionalText,
  current: z.boolean(),
  employmentType: z.string().max(80).default(""),
  description: z.string().max(2000),
  achievements: z.array(z.string().max(400)),
  technologies: z.array(z.string().max(40)).default([]),
});

export const educationItemSchema = z.object({
  id: z.string(),
  school: z.string().min(1, "School is required").max(160),
  degree: z.string().max(120),
  field: z.string().max(120),
  location: optionalText,
  startDate: optionalText,
  endDate: optionalText,
  current: z.boolean().default(false),
  description: z.string().max(1000),
});

export const skillItemSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Skill name is required").max(80),
  level: z.enum(["beginner", "intermediate", "advanced", "expert"]),
  category: z.string().max(80),
});

export const projectItemSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Project name is required").max(120),
  role: z.string().max(120).default(""),
  description: z.string().max(1500),
  technologies: z.array(z.string().max(40)),
  features: z.string().max(800).default(""),
  challenges: z.string().max(800).default(""),
  contribution: z.string().max(800).default(""),
  result: z.string().max(800).default(""),
  url: optionalUrl,
  githubUrl: optionalUrl,
});

export const certificationItemSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Certification is required").max(160),
  issuer: z.string().max(160),
  date: optionalText,
  url: optionalUrl,
});

export const languageItemSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Language is required").max(80),
  proficiency: z.enum([
    "elementary",
    "limited",
    "professional",
    "full-professional",
    "native",
  ]),
  detail: z.string().max(80).default(""),
});

export const awardItemSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Award is required").max(160),
  organization: z.string().max(160),
  date: optionalText,
  description: z.string().max(800),
});

export const resumeDesignSchema = z.object({
  template: z.enum(TEMPLATE_IDS),
  font: z.enum(RESUME_FONTS),
  fontSize: z.number().min(8).max(14),
  headingSize: z.number().min(10).max(22),
  primaryColor: z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/),
  lineHeight: z.number().min(1.1).max(1.9),
  sectionSpacing: z.number().min(8).max(36),
  pageMargin: z.number().min(10).max(28),
  density: z.enum(DENSITY_OPTIONS),
  atsFriendly: z.boolean(),
});

export const resumePreferencesSchema = z.object({
  targetPosition: z.string().max(80).default("Software Engineer"),
  companyType: z.string().max(80).default(""),
  jobDescription: z.string().max(12000).default(""),
  showNativeName: z.boolean().default(true),
  showKanaName: z.boolean().default(true),
  showBirthDate: z.boolean().default(false),
  showGender: z.boolean().default(false),
  showNationality: z.boolean().default(false),
  showVisa: z.boolean().default(false),
});

export const resumeContentSchema = z.object({
  personal: personalSchema,
  summary: z.string().max(2000),
  selfPr: z.string().max(2000).default(""),
  experience: z.array(experienceItemSchema),
  education: z.array(educationItemSchema),
  skills: z.array(skillItemSchema),
  projects: z.array(projectItemSchema),
  certifications: z.array(certificationItemSchema),
  languages: z.array(languageItemSchema),
  awards: z.array(awardItemSchema),
  sectionOrder: z.array(
    z.enum([
      "personal",
      "summary",
      "experience",
      "education",
      "skills",
      "projects",
      "certifications",
      "languages",
      "awards",
    ]),
  ),
  hiddenSections: z.array(
    z.enum([
      "personal",
      "summary",
      "experience",
      "education",
      "skills",
      "projects",
      "certifications",
      "languages",
      "awards",
    ]),
  ),
  preferences: resumePreferencesSchema.default({
    targetPosition: "Software Engineer",
    companyType: "",
    jobDescription: "",
    showNativeName: true,
    showKanaName: true,
    showBirthDate: false,
    showGender: false,
    showNationality: false,
    showVisa: false,
  }),
});

export const loginSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const registerSchema = z
  .object({
    fullName: z.string().min(2, "Full name is required").max(120),
    email: z.email("Enter a valid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(8, "Confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const profileSchema = z.object({
  fullName: z.string().min(2, "Full name is required").max(120),
});

export const passwordSchema = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(8, "Confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const createResumeSchema = z.object({
  title: z.string().min(1, "Resume name is required").max(80),
  template: z.enum(TEMPLATE_IDS),
  useSample: z.boolean(),
  guided: z.boolean().optional(),
});

export const renameResumeSchema = z.object({
  title: z.string().min(1, "Resume name is required").max(80),
});

export const publishSchema = z.object({
  slug: z
    .string()
    .min(3, "Slug must be at least 3 characters")
    .max(60)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens"),
  allowDownload: z.boolean(),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
export type CreateResumeValues = z.infer<typeof createResumeSchema>;
