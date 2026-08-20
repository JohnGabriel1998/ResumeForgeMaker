"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { createLocalResume } from "@/lib/storage/local-resumes";
import { DEMO_RESUME_TITLE } from "@/lib/demo/john-gabriel";

export default function StartPage() {
  const router = useRouter();
  const started = useRef(false);

  useEffect(() => {
    if (started.current) {
      return;
    }
    started.current = true;
    const resume = createLocalResume({
      title: DEMO_RESUME_TITLE,
      template: "developer",
      useSample: true,
    });
    router.replace(`/editor/${resume.id}`);
  }, [router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 px-4 text-center">
      <p className="text-sm font-medium">Opening the editor</p>
      <p className="text-sm text-muted-foreground">No account needed. Your resume is saved on this device.</p>
    </div>
  );
}
