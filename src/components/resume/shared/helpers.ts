import { formatDateRange, formatMonthYear } from "@/lib/format";
import type { LanguageItem, SkillItem } from "@/types/resume";

export function contactParts(values: {
  email?: string;
  phone?: string;
  location?: string;
  website?: string;
  linkedin?: string;
  github?: string;
}): { label: string; href?: string }[] {
  const parts: { label: string; href?: string }[] = [];
  if (values.email) parts.push({ label: values.email, href: `mailto:${values.email}` });
  if (values.phone) parts.push({ label: values.phone, href: `tel:${values.phone}` });
  if (values.location) parts.push({ label: values.location });
  if (values.website) parts.push({ label: prettyUrl(values.website), href: withProtocol(values.website) });
  if (values.linkedin) parts.push({ label: "LinkedIn", href: withProtocol(values.linkedin) });
  if (values.github) parts.push({ label: "GitHub", href: withProtocol(values.github) });
  return parts;
}

export function prettyUrl(value: string): string {
  return value.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export function withProtocol(value: string): string {
  if (!value) return "";
  if (value.startsWith("http://") || value.startsWith("https://")) return value;
  return `https://${value}`;
}

export function dateLabel(start: string, end: string, current = false): string {
  return formatDateRange(start, end, current);
}

export function monthLabel(value: string): string {
  return formatMonthYear(value);
}

export const SKILL_LEVELS: Record<SkillItem["level"], string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
  expert: "Expert",
};

export const LANGUAGE_LEVELS: Record<LanguageItem["proficiency"], string> = {
  elementary: "Elementary",
  limited: "Limited working",
  professional: "Professional working",
  "full-professional": "Full professional",
  native: "Native",
};

export const SKILL_LEVEL_VALUE: Record<SkillItem["level"], number> = {
  beginner: 0.35,
  intermediate: 0.55,
  advanced: 0.8,
  expert: 1,
};

export function groupSkills(skills: SkillItem[]): Record<string, SkillItem[]> {
  return skills.reduce<Record<string, SkillItem[]>>((groups, skill) => {
    const key = skill.category.trim() || "Skills";
    groups[key] = groups[key] ?? [];
    groups[key].push(skill);
    return groups;
  }, {});
}
