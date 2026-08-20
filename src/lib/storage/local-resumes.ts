import { createId } from "@/lib/id";
import { createDemoContent, createDemoDesign, DEMO_RESUME_TITLE } from "@/lib/demo/john-gabriel";
import { createEmptyContent, DEFAULT_DESIGN, getTemplateDesignDefaults, withTemplateContent } from "@/lib/resume/defaults";
import { normalizeContent, normalizeDesign } from "@/features/resumes/mappers";
import type { Resume, ResumeContent, ResumeDesign, ResumeListItem, TemplateId } from "@/types/resume";

export const GUEST_USER_ID = "guest";
const STORAGE_KEY = "resumeforge.local-resumes";

export function isGuestResume(resume: Pick<Resume, "userId">): boolean {
  return resume.userId === GUEST_USER_ID;
}

function readAll(): Resume[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as Resume[];
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.map((resume) => ({
      ...resume,
      content: normalizeContent(resume.content),
      design: normalizeDesign(resume.design),
    }));
  } catch {
    return [];
  }
}

function writeAll(resumes: Resume[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(resumes));
}

export function listLocalResumes(): Resume[] {
  return readAll().sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
}

export function toResumeListItem(resume: Resume): ResumeListItem {
  return {
    id: resume.id,
    title: resume.title,
    template: resume.template,
    status: resume.status,
    isPublished: resume.isPublished,
    slug: resume.slug,
    updatedAt: resume.updatedAt,
    createdAt: resume.createdAt,
    fullName: resume.content.personal.fullName,
    professionalTitle: resume.content.personal.title,
  };
}

export function getLocalResume(id: string): Resume | null {
  return readAll().find((resume) => resume.id === id) ?? null;
}

export function upsertLocalResume(resume: Resume): Resume {
  const resumes = readAll().filter((item) => item.id !== resume.id);
  resumes.unshift(resume);
  writeAll(resumes);
  return resume;
}

export function deleteLocalResume(id: string) {
  writeAll(readAll().filter((resume) => resume.id !== id));
}

export function createLocalResume(input: {
  title: string;
  template: TemplateId;
  useSample: boolean;
}): Resume {
  const now = new Date().toISOString();
  const content = withTemplateContent(
    input.template,
    input.useSample ? createDemoContent() : createEmptyContent(),
  );
  const design = {
    ...(input.useSample ? createDemoDesign() : DEFAULT_DESIGN),
    ...getTemplateDesignDefaults(input.template),
  };

  const resume: Resume = {
    id: createId(),
    userId: GUEST_USER_ID,
    title: input.title.trim() || DEMO_RESUME_TITLE,
    slug: null,
    template: input.template,
    status: "draft",
    isPublished: false,
    allowDownload: true,
    content,
    design,
    createdAt: now,
    updatedAt: now,
  };

  return upsertLocalResume(resume);
}

export function saveLocalResume(input: {
  id: string;
  title: string;
  content: ResumeContent;
  design: ResumeDesign;
}): { savedAt?: string; error?: string } {
  const current = getLocalResume(input.id);
  if (!current) {
    return { error: "Resume not found on this device." };
  }

  const savedAt = new Date().toISOString();
  upsertLocalResume({
    ...current,
    title: input.title.trim() || current.title,
    template: input.design.template,
    content: input.content,
    design: input.design,
    updatedAt: savedAt,
  });
  return { savedAt };
}

export function duplicateLocalResume(id: string): { id?: string; error?: string } {
  const current = getLocalResume(id);
  if (!current) {
    return { error: "Resume not found on this device." };
  }

  const now = new Date().toISOString();
  const copy = upsertLocalResume({
    ...current,
    id: createId(),
    title: `${current.title} copy`,
    slug: null,
    isPublished: false,
    status: "draft",
    createdAt: now,
    updatedAt: now,
  });
  return { id: copy.id };
}

export function renameLocalResume(id: string, title: string): { error?: string } {
  const current = getLocalResume(id);
  if (!current) {
    return { error: "Resume not found on this device." };
  }
  upsertLocalResume({
    ...current,
    title: title.trim() || current.title,
    updatedAt: new Date().toISOString(),
  });
  return {};
}
