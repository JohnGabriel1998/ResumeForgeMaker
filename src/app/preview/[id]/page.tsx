import { PreviewView } from "@/components/resume/preview-view";
import { LocalResumeGate } from "@/components/editor/local-resume-gate";
import { getResume } from "@/features/resumes/actions";

export const metadata = {
  title: "Preview",
};

export default async function PreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const resume = await getResume(id);
  if (resume) {
    return <PreviewView resume={resume} />;
  }

  return <LocalResumeGate id={id} mode="preview" />;
}
