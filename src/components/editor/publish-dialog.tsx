"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { publishResume, unpublishResume } from "@/features/resumes/actions";
import { publishSchema } from "@/lib/validation/resume";
import { slugify } from "@/lib/slug";
import { getAppUrl } from "@/lib/env";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Field } from "@/components/ui/field";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Resume } from "@/types/resume";
import { isGuestResume } from "@/lib/storage/local-resumes";
import Link from "next/link";

export function PublishDialog({
  resume,
  open,
  onOpenChange,
}: {
  resume: Resume;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const form = useForm({
    resolver: zodResolver(publishSchema),
    defaultValues: {
      slug: resume.slug || slugify(resume.content.personal.fullName || resume.title),
      allowDownload: resume.allowDownload,
    },
  });
  const [pending, setPending] = useState(false);

  const onPublish = form.handleSubmit(async (values) => {
    setPending(true);
    const result = await publishResume({ id: resume.id, ...values });
    setPending(false);
    if (result.error) {
      toast.error(result.error);
      return;
    }
    toast.success("Resume published");
    onOpenChange(false);
  });

  const onUnpublish = async () => {
    setPending(true);
    const result = await unpublishResume(resume.id);
    setPending(false);
    if (result.error) {
      toast.error(result.error);
      return;
    }
    toast.success("Resume unpublished");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{resume.isPublished ? "Public resume" : "Publish resume"}</DialogTitle>
          <DialogDescription>
            {isGuestResume(resume)
              ? "You can download or print this resume now. A public URL is optional and needs an account."
              : "A public URL lets you share this resume without giving someone access to the editor."}
          </DialogDescription>
        </DialogHeader>
        {isGuestResume(resume) ? (
          <div className="grid gap-3">
            <p className="text-sm text-muted-foreground">
              Use Download PDF or Print in the editor toolbar. Create an account only if you want to publish a link.
            </p>
            <DialogFooter>
              <Button variant="outline" render={<Link href="/register" />}>
                Optional: create account
              </Button>
              <Button onClick={() => onOpenChange(false)}>Keep editing</Button>
            </DialogFooter>
          </div>
        ) : (
          <form className="grid gap-3" onSubmit={onPublish}>
            <Field label="Public URL" htmlFor="slug" error={form.formState.errors.slug?.message}>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">/resume/</span>
                <Input id="slug" {...form.register("slug")} />
              </div>
            </Field>
            {resume.isPublished && resume.slug ? (
              <p className="text-xs text-muted-foreground">
                Live at {getAppUrl()}/resume/{resume.slug}
              </p>
            ) : null}
            <label className="flex items-center justify-between gap-3 text-sm">
              Allow visitors to download a PDF
              <Switch
                checked={form.watch("allowDownload")}
                onCheckedChange={(checked) => form.setValue("allowDownload", Boolean(checked))}
              />
            </label>
            <DialogFooter>
              {resume.isPublished ? (
                <Button type="button" variant="outline" onClick={onUnpublish} disabled={pending}>
                  Unpublish
                </Button>
              ) : null}
              <Button type="submit" disabled={pending}>
                {resume.isPublished ? "Update" : "Publish"}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
