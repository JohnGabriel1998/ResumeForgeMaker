"use client";

import { createResume } from "@/features/resumes/actions";
import { createLocalResume } from "@/lib/storage/local-resumes";
import type { TemplateId } from "@/types/resume";

export async function startResume(input: {
  title: string;
  template: TemplateId;
  useSample: boolean;
  signedIn?: boolean;
}): Promise<{ id?: string; error?: string }> {
  if (input.signedIn) {
    const result = await createResume({
      title: input.title,
      template: input.template,
      useSample: input.useSample,
    });
    if (result.id) {
      return result;
    }
  }

  const resume = createLocalResume({
    title: input.title,
    template: input.template,
    useSample: input.useSample,
  });
  return { id: resume.id };
}
