"use client";

import { ResumeRenderer } from "@/components/resume/resume-renderer";
import { cn } from "@/lib/utils";
import type { Resume } from "@/types/resume";

export function ResumePreview({
  resume,
  scale = 0.72,
  className,
}: {
  resume: Pick<Resume, "content" | "design">;
  scale?: number;
  className?: string;
}) {
  return (
    <div className={cn("flex justify-center overflow-auto", className)}>
      <div
        className="resume-preview-frame origin-top"
        style={{
          width: `calc(210mm * ${scale})`,
          minHeight: `calc(297mm * ${scale})`,
        }}
      >
        <div
          className="resume-preview-scale"
          style={{
            width: "210mm",
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          <ResumeRenderer resume={resume} />
        </div>
      </div>
    </div>
  );
}
