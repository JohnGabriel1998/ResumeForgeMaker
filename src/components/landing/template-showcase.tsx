"use client";

import Link from "next/link";
import { getTemplateDesignDefaults, getTemplateSectionOrder, TEMPLATE_META } from "@/lib/resume/defaults";
import { TEMPLATE_IDS } from "@/types/resume";
import { ResumePreview } from "@/components/resume/resume-preview";
import { createDemoContent, createDemoDesign } from "@/lib/demo/john-gabriel";
import { Button } from "@/components/ui/button";

export function TemplateShowcase() {
  const sample = createDemoContent();

  return (
    <section className="border-b py-20">
      <div className="mx-auto w-full max-w-6xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-3xl tracking-tight">Templates that share one model</h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Each template renders the same resume document differently. Change the layout without duplicating business logic.
            </p>
          </div>
          <Button variant="outline" render={<Link href="/templates" />}>
            View all templates
          </Button>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {TEMPLATE_IDS.map((id) => (
            <article key={id} className="overflow-hidden rounded-2xl border bg-stone-50">
              <div className="max-h-[320px] overflow-hidden p-4">
                <ResumePreview
                  resume={{
                    content: { ...sample, sectionOrder: getTemplateSectionOrder(id) },
                    design: { ...createDemoDesign(), ...getTemplateDesignDefaults(id) },
                  }}
                  scale={0.38}
                />
              </div>
              <div className="border-t bg-background p-4">
                <h3 className="font-medium">{TEMPLATE_META[id].name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{TEMPLATE_META[id].description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
