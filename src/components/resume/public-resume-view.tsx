"use client";

import Link from "next/link";
import { Download, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ResumeRenderer } from "@/components/resume/resume-renderer";
import { ResumeExportSurface } from "@/components/resume/resume-export-surface";
import { downloadResumePdf, printResume } from "@/lib/pdf/print";
import { contactParts } from "@/components/resume/shared/helpers";
import type { Resume } from "@/types/resume";

export function PublicResumeView({
  resume,
  showDownload,
}: {
  resume: Resume;
  showDownload: boolean;
}) {
  const contacts = contactParts(resume.content.personal);

  return (
    <div className="min-h-screen bg-stone-100">
      <ResumeExportSurface resume={resume} />
      <header className="border-b bg-background">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 py-3">
          <div>
            <p className="text-sm font-medium">{resume.content.personal.fullName || resume.title}</p>
            <p className="text-xs text-muted-foreground">{resume.content.personal.title}</p>
          </div>
          <div className="flex items-center gap-2">
            {showDownload ? (
              <>
                <Button variant="outline" size="sm" onClick={printResume}>
                  <Printer data-icon="inline-start" />
                  Print
                </Button>
                <Button size="sm" onClick={() => void downloadResumePdf(resume.content.personal.fullName || resume.title)}>
                  <Download data-icon="inline-start" />
                  Download PDF
                </Button>
              </>
            ) : null}
            <Button variant="ghost" size="sm" render={<Link href="/" />}>
              ResumeForge
            </Button>
          </div>
        </div>
      </header>
      {contacts.length > 0 ? (
        <div className="mx-auto flex w-full max-w-5xl flex-wrap gap-3 px-4 py-3 text-sm">
          {contacts.map((item) =>
            item.href ? (
              <a key={item.label} href={item.href} className="text-muted-foreground hover:text-foreground">
                {item.label}
              </a>
            ) : (
              <span key={item.label} className="text-muted-foreground">
                {item.label}
              </span>
            ),
          )}
        </div>
      ) : null}
      <div className="mx-auto w-fit py-8">
        <ResumeRenderer resume={resume} />
      </div>
    </div>
  );
}
