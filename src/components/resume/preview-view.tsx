"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ResumeRenderer } from "@/components/resume/resume-renderer";
import { ResumeExportSurface } from "@/components/resume/resume-export-surface";
import { downloadResumePdf, printResume } from "@/lib/pdf/print";
import type { Resume } from "@/types/resume";

export function PreviewView({ resume }: { resume: Resume }) {
  return (
    <div className="min-h-screen bg-stone-100">
      <ResumeExportSurface resume={resume} />
      <header className="flex items-center justify-between border-b bg-background px-4 py-3">
        <div>
          <p className="text-sm font-medium">{resume.title}</p>
          <p className="text-xs text-muted-foreground">Preview</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" render={<Link href={`/editor/${resume.id}`} />}>
            Back to editor
          </Button>
          <Button variant="outline" size="sm" onClick={printResume}>
            Print Resume
          </Button>
          <Button size="sm" onClick={() => void downloadResumePdf(resume.content.personal.fullName || resume.title)}>
            Download PDF
          </Button>
        </div>
      </header>
      <div className="mx-auto w-fit py-8">
        <ResumeRenderer resume={resume} />
      </div>
    </div>
  );
}
