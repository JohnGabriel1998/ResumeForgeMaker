"use client";

import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/ui/field";
import { useLiveForm } from "@/features/editor/use-live-form";
import { z } from "zod";

const schema = z.object({
  summary: z.string().max(2000, "Keep the summary under 2,000 characters"),
  selfPr: z.string().max(2000, "Keep the self PR under 2,000 characters"),
});

export function SummaryForm({
  summary,
  selfPr,
  onChange,
  revision,
}: {
  summary: string;
  selfPr: string;
  onChange: (value: { summary: string; selfPr: string }) => void;
  revision: number;
}) {
  const form = useLiveForm({ summary, selfPr }, onChange, schema);

  return (
    <form className="grid gap-3" onSubmit={(event) => event.preventDefault()}>
      <Field
        label="Professional summary"
        htmlFor="summary"
        hint="2–4 sentences. Use only roles, companies, and technologies you have actually used."
        error={form.formState.errors.summary?.message}
      >
        <Textarea id="summary" rows={7} {...form.register("summary")} />
      </Field>
      <Field
        label="Self PR"
        htmlFor="selfPr"
        hint="Shown on the Japan Resume template as 自己PR."
        error={form.formState.errors.selfPr?.message}
      >
        <Textarea id="selfPr" rows={7} {...form.register("selfPr")} />
      </Field>
    </form>
  );
}
