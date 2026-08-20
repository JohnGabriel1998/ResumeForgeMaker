"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { startResume } from "@/features/resumes/workspace";
import { createResumeSchema, type CreateResumeValues } from "@/lib/validation/resume";
import { TEMPLATE_META } from "@/lib/resume/defaults";
import { TEMPLATE_IDS } from "@/types/resume";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function CreateResumeDialog({
  open,
  onOpenChange,
  signedIn = false,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  signedIn?: boolean;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const form = useForm<CreateResumeValues>({
    resolver: zodResolver(createResumeSchema),
    defaultValues: {
      title: "Software Developer Resume",
      template: "developer",
      useSample: true,
      guided: false,
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setPending(true);
    const result = await startResume({ ...values, signedIn });
    setPending(false);
    if (result.error || !result.id) {
      toast.error(result.error ?? "Unable to create resume.");
      return;
    }
    onOpenChange(false);
    const openGuide = values.guided || values.template === "japan-resume";
    router.push(openGuide ? `/editor/${result.id}?guide=1` : `/editor/${result.id}`);
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create resume</DialogTitle>
          <DialogDescription>
            Start from a sample resume or a blank document. No account is required.
          </DialogDescription>
        </DialogHeader>
        <form className="grid gap-3" onSubmit={onSubmit}>
          <Field label="Resume name" htmlFor="title" error={form.formState.errors.title?.message}>
            <Input id="title" {...form.register("title")} />
          </Field>
          <Field label="Template">
            <Select
              value={form.watch("template")}
              onValueChange={(value) => {
                if (value) form.setValue("template", value as CreateResumeValues["template"]);
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TEMPLATE_IDS.map((id) => (
                  <SelectItem key={id} value={id}>
                    {TEMPLATE_META[id].name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <label className="flex items-start gap-2 text-sm">
            <Checkbox
              checked={form.watch("useSample")}
              onCheckedChange={(checked) => form.setValue("useSample", Boolean(checked))}
            />
            <span>
              Use sample content for John Gabriel Bagacina
              <span className="mt-1 block text-xs text-muted-foreground">
                Realistic software developer data you can replace with your own.
              </span>
            </span>
          </label>
          <label className="flex items-start gap-2 text-sm">
            <Checkbox
              checked={form.watch("guided")}
              onCheckedChange={(checked) => form.setValue("guided", Boolean(checked))}
            />
            <span>
              Start with guided setup
              <span className="mt-1 block text-xs text-muted-foreground">
                Step-by-step wizard. Japan Resume always starts with this flow.
              </span>
            </span>
          </label>
          <DialogFooter>
            <Button type="submit" disabled={pending}>
              {pending ? "Creating..." : "Create resume"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
