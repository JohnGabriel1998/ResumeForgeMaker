"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser, requireUser } from "@/features/auth/session";
import { isSupabaseConfigured } from "@/lib/env";
import { mapResume, mapResumeListItem, type ResumeRow } from "@/features/resumes/mappers";
import { createDemoContent, createDemoDesign, DEMO_RESUME_TITLE } from "@/lib/demo/john-gabriel";
import { createEmptyContent, DEFAULT_DESIGN, getTemplateDesignDefaults, withTemplateContent } from "@/lib/resume/defaults";
import { slugify, uniqueSlug } from "@/lib/slug";
import {
  createResumeSchema,
  publishSchema,
  renameResumeSchema,
  resumeContentSchema,
  resumeDesignSchema,
} from "@/lib/validation/resume";
import type { Resume, ResumeContent, ResumeDesign, ResumeListItem, TemplateId } from "@/types/resume";

async function getOwnedResume(id: string) {
  const user = await requireUser();
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("resumes")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (error || !data) {
    return { user, supabase, row: null as ResumeRow | null };
  }

  return { user, supabase, row: data as ResumeRow };
}

export async function listResumes(query?: string): Promise<ResumeListItem[]> {
  const user = await requireUser();
  const supabase = await createClient();
  let request = supabase
    .from("resumes")
    .select("*")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false });

  const { data, error } = await request;
  if (error || !data) {
    return [];
  }

  const items = (data as ResumeRow[]).map(mapResumeListItem);
  const needle = query?.trim().toLowerCase();
  if (!needle) {
    return items;
  }

  return items.filter((item) => {
    return (
      item.title.toLowerCase().includes(needle) ||
      item.fullName.toLowerCase().includes(needle) ||
      item.professionalTitle.toLowerCase().includes(needle) ||
      item.template.toLowerCase().includes(needle)
    );
  });
}

export async function getResume(id: string): Promise<Resume | null> {
  const user = await getCurrentUser();
  if (!user || !isSupabaseConfigured()) {
    return null;
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("resumes")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return mapResume(data as ResumeRow);
}

export async function getPublicResume(slug: string): Promise<Resume | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("resumes")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return mapResume(data as ResumeRow);
}

export async function createResume(input: {
  title: string;
  template: TemplateId;
  useSample: boolean;
}): Promise<{ id?: string; error?: string }> {
  const parsed = createResumeSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid resume details." };
  }

  const user = await requireUser();
  const supabase = await createClient();
  const content = withTemplateContent(
    parsed.data.template,
    parsed.data.useSample ? createDemoContent() : createEmptyContent(),
  );
  const design = {
    ...(parsed.data.useSample ? createDemoDesign() : DEFAULT_DESIGN),
    ...getTemplateDesignDefaults(parsed.data.template),
  };

  const { data, error } = await supabase
    .from("resumes")
    .insert({
      user_id: user.id,
      title: parsed.data.title,
      template: parsed.data.template,
      status: "draft",
      is_published: false,
      allow_download: true,
      content,
      design,
    })
    .select("id")
    .single();

  if (error || !data) {
    return { error: error?.message ?? "Unable to create resume." };
  }

  revalidatePath("/dashboard");
  return { id: data.id as string };
}

export async function createDemoResume(): Promise<{ id?: string; error?: string }> {
  return createResume({
    title: DEMO_RESUME_TITLE,
    template: "developer",
    useSample: true,
  });
}

export async function saveResume(input: {
  id: string;
  title: string;
  content: ResumeContent;
  design: ResumeDesign;
}): Promise<{ savedAt?: string; error?: string }> {
  const contentParsed = resumeContentSchema.safeParse(input.content);
  const designParsed = resumeDesignSchema.safeParse(input.design);
  if (!contentParsed.success) {
    return { error: contentParsed.error.issues[0]?.message ?? "Resume content is invalid." };
  }
  if (!designParsed.success) {
    return { error: designParsed.error.issues[0]?.message ?? "Design settings are invalid." };
  }

  const { user, supabase, row } = await getOwnedResume(input.id);
  if (!row) {
    return { error: "Resume not found." };
  }

  const { data, error } = await supabase
    .from("resumes")
    .update({
      title: input.title.trim() || row.title,
      template: designParsed.data.template,
      content: contentParsed.data,
      design: designParsed.data,
    })
    .eq("id", input.id)
    .eq("user_id", user.id)
    .select("updated_at")
    .single();

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath(`/editor/${input.id}`);
  revalidatePath(`/preview/${input.id}`);
  if (row.slug) {
    revalidatePath(`/resume/${row.slug}`);
  }

  return { savedAt: data?.updated_at as string };
}

export async function duplicateResume(id: string): Promise<{ id?: string; error?: string }> {
  const { user, supabase, row } = await getOwnedResume(id);
  if (!row) {
    return { error: "Resume not found." };
  }

  const { data, error } = await supabase
    .from("resumes")
    .insert({
      user_id: user.id,
      title: `${row.title} copy`,
      template: row.template,
      status: "draft",
      is_published: false,
      allow_download: row.allow_download,
      slug: null,
      content: row.content,
      design: row.design,
    })
    .select("id")
    .single();

  if (error || !data) {
    return { error: error?.message ?? "Unable to duplicate resume." };
  }

  revalidatePath("/dashboard");
  return { id: data.id as string };
}

export async function renameResume(
  id: string,
  title: string,
): Promise<{ error?: string }> {
  const parsed = renameResumeSchema.safeParse({ title });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message };
  }

  const { user, supabase, row } = await getOwnedResume(id);
  if (!row) {
    return { error: "Resume not found." };
  }

  const { error } = await supabase
    .from("resumes")
    .update({ title: parsed.data.title })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath(`/editor/${id}`);
  return {};
}

export async function deleteResume(id: string): Promise<{ error?: string }> {
  const { user, supabase, row } = await getOwnedResume(id);
  if (!row) {
    return { error: "Resume not found." };
  }

  const { error } = await supabase.from("resumes").delete().eq("id", id).eq("user_id", user.id);
  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  return {};
}

export async function publishResume(input: {
  id: string;
  slug: string;
  allowDownload: boolean;
}): Promise<{ error?: string; url?: string }> {
  const parsed = publishSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message };
  }

  const { user, supabase, row } = await getOwnedResume(input.id);
  if (!row) {
    return { error: "Resume not found." };
  }

  const requested = slugify(parsed.data.slug);
  const { data: existing } = await supabase.from("resumes").select("slug").neq("id", input.id);
  const taken = (existing ?? []).map((item) => String(item.slug ?? "")).filter(Boolean);
  const slug = uniqueSlug(requested, taken);

  const { error } = await supabase
    .from("resumes")
    .update({
      slug,
      is_published: true,
      status: "published",
      allow_download: parsed.data.allowDownload,
    })
    .eq("id", input.id)
    .eq("user_id", user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath(`/editor/${input.id}`);
  revalidatePath(`/resume/${slug}`);
  return { url: `/resume/${slug}` };
}

export async function unpublishResume(id: string): Promise<{ error?: string }> {
  const { user, supabase, row } = await getOwnedResume(id);
  if (!row) {
    return { error: "Resume not found." };
  }

  const { error } = await supabase
    .from("resumes")
    .update({
      is_published: false,
      status: "draft",
    })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath(`/editor/${id}`);
  if (row.slug) {
    revalidatePath(`/resume/${row.slug}`);
  }
  return {};
}

export async function suggestSlug(name: string): Promise<string> {
  return slugify(name);
}
