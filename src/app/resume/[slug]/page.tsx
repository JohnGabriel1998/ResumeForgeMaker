import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublicResumeView } from "@/components/resume/public-resume-view";
import { getPublicResume } from "@/features/resumes/actions";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resume = await getPublicResume(slug);
  if (!resume) {
    return { title: "Resume not found" };
  }

  const name = resume.content.personal.fullName || resume.title;
  const title = resume.content.personal.title;

  return {
    title: name,
    description: title
      ? `${name} — ${title}. View this professional resume on ResumeForge.`
      : `View ${name}'s professional resume on ResumeForge.`,
  };
}

export default async function PublicResumePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resume = await getPublicResume(slug);
  if (!resume) {
    notFound();
  }

  return <PublicResumeView resume={resume} showDownload={resume.allowDownload} />;
}
