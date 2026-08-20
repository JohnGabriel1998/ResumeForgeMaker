import { EditorShell } from "@/components/editor/editor-shell";
import { LocalResumeGate } from "@/components/editor/local-resume-gate";
import { getResume } from "@/features/resumes/actions";

export const metadata = {
  title: "Editor",
};

export default async function EditorPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ guide?: string }>;
}) {
  const { id } = await params;
  const { guide } = await searchParams;
  const guided = guide === "1";
  const resume = await getResume(id);
  if (resume) {
    return <EditorShell initial={resume} guided={guided} />;
  }

  return <LocalResumeGate id={id} mode="editor" guided={guided} />;
}
