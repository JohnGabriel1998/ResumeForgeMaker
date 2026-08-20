"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { EditorShell } from "@/components/editor/editor-shell";
import { PreviewView } from "@/components/resume/preview-view";
import { Button } from "@/components/ui/button";
import { getLocalResume } from "@/lib/storage/local-resumes";
import type { Resume } from "@/types/resume";

export function LocalResumeGate({
  id,
  mode,
  guided = false,
}: {
  id: string;
  mode: "editor" | "preview";
  guided?: boolean;
}) {
  const [resume, setResume] = useState<Resume | null | undefined>(undefined);

  useEffect(() => {
    setResume(getLocalResume(id));
  }, [id]);

  if (resume === undefined) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-muted-foreground">
        Loading resume...
      </div>
    );
  }

  if (!resume) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="text-2xl font-medium">Resume not found</h1>
        <p className="max-w-md text-sm text-muted-foreground">
          This resume is not saved on this device. Create a new one to start editing right away.
        </p>
        <Button render={<Link href="/start" />}>Create a resume</Button>
      </div>
    );
  }

  if (mode === "preview") {
    return <PreviewView resume={resume} />;
  }

  return <EditorShell initial={resume} guided={guided} />;
}
