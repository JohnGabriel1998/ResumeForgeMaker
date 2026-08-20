"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { getTemplateDesignDefaults, getTemplateSectionOrder, TEMPLATE_META } from "@/lib/resume/defaults";
import { TEMPLATE_IDS, type TemplateId } from "@/types/resume";
import { startResume } from "@/features/resumes/workspace";
import { createDemoContent, createDemoDesign } from "@/lib/demo/john-gabriel";
import { ResumePreview } from "@/components/resume/resume-preview";
import { Button } from "@/components/ui/button";

export function TemplatesGallery({ signedIn }: { signedIn: boolean }) {
  const router = useRouter();
  const [pending, setPending] = useState<TemplateId | null>(null);
  const sample = createDemoContent();

  const useTemplate = async (template: TemplateId) => {
    setPending(template);
    const result = await startResume({
      title: `${TEMPLATE_META[template].name} resume`,
      template,
      useSample: true,
      signedIn,
    });
    setPending(null);
    if (result.error || !result.id) {
      toast.error(result.error ?? "Unable to create resume.");
      return;
    }
    router.push(`/editor/${result.id}`);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {TEMPLATE_IDS.map((id) => (
        <article key={id} className="overflow-hidden rounded-2xl border bg-stone-50">
          <div className="max-h-[380px] overflow-hidden p-4">
            <ResumePreview
              resume={{
                content: { ...sample, sectionOrder: getTemplateSectionOrder(id) },
                design: { ...createDemoDesign(), ...getTemplateDesignDefaults(id) },
              }}
              scale={0.42}
            />
          </div>
          <div className="border-t bg-background p-5">
            <h2 className="font-medium">{TEMPLATE_META[id].name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{TEMPLATE_META[id].description}</p>
            <p className="mt-1 text-xs text-muted-foreground">Best for {TEMPLATE_META[id].bestFor}</p>
            <Button className="mt-4" onClick={() => void useTemplate(id)} disabled={pending === id}>
              {pending === id ? "Opening..." : "Use template"}
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}
