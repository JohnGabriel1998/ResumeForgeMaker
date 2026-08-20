"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ResumeRenderer } from "@/components/resume/resume-renderer";
import { RESUME_EXPORT_ID } from "@/lib/pdf/constants";
import type { Resume } from "@/types/resume";

export function ResumeExportSurface({
  resume,
}: {
  resume: Pick<Resume, "content" | "design">;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return createPortal(
    <div className="resume-export-offscreen" aria-hidden="true">
      <div id={RESUME_EXPORT_ID}>
        <ResumeRenderer resume={resume} />
      </div>
    </div>,
    document.body,
  );
}
