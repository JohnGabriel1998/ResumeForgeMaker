"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MoreHorizontal } from "lucide-react";
import { toast } from "sonner";
import { formatRelativeTime } from "@/lib/format";
import { TEMPLATE_META } from "@/lib/resume/defaults";
import { deleteResume, duplicateResume, renameResume } from "@/features/resumes/actions";
import { deleteLocalResume, duplicateLocalResume, renameLocalResume } from "@/lib/storage/local-resumes";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { ResumeListItem } from "@/types/resume";

export function ResumeCard({
  resume,
  local = false,
  onLocalChange,
}: {
  resume: ResumeListItem;
  local?: boolean;
  onLocalChange?: () => void;
}) {
  const router = useRouter();
  const [renameOpen, setRenameOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [title, setTitle] = useState(resume.title);

  const onDuplicate = async () => {
    const result = local ? duplicateLocalResume(resume.id) : await duplicateResume(resume.id);
    if (result.error || !result.id) {
      toast.error(result.error ?? "Unable to duplicate.");
      return;
    }
    toast.success("Resume duplicated");
    onLocalChange?.();
    router.push(`/editor/${result.id}`);
  };

  const onRename = async () => {
    const result = local ? renameLocalResume(resume.id, title) : await renameResume(resume.id, title);
    if (result.error) {
      toast.error(result.error);
      return;
    }
    toast.success("Resume renamed");
    setRenameOpen(false);
    onLocalChange?.();
    if (!local) {
      router.refresh();
    }
  };

  const onDelete = async () => {
    const result = local ? (deleteLocalResume(resume.id), {}) : await deleteResume(resume.id);
    if (result.error) {
      toast.error(result.error);
      return;
    }
    toast.success("Resume deleted");
    setDeleteOpen(false);
    onLocalChange?.();
    if (!local) {
      router.refresh();
    }
  };

  return (
    <article className="flex flex-col rounded-2xl border bg-card shadow-sm">
      <Link href={`/editor/${resume.id}`} className="block border-b bg-stone-50 p-4">
        <div className="flex aspect-[3/2] items-end rounded-xl border bg-white p-4">
          <div>
            <p className="text-sm font-medium">{resume.fullName || resume.title}</p>
            <p className="text-xs text-muted-foreground">{resume.professionalTitle || TEMPLATE_META[resume.template].name}</p>
          </div>
        </div>
      </Link>
      <div className="flex items-start justify-between gap-2 p-4">
        <div className="min-w-0">
          <h3 className="truncate font-medium">{resume.title}</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            {TEMPLATE_META[resume.template].name} · Updated {formatRelativeTime(resume.updatedAt)}
          </p>
          <Badge variant="outline" className="mt-2">
            {resume.isPublished ? "Published" : "Draft"}
          </Badge>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" />}>
            <MoreHorizontal />
            <span className="sr-only">Resume actions</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => router.push(`/editor/${resume.id}`)}>Edit</DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push(`/preview/${resume.id}`)}>Preview</DropdownMenuItem>
            <DropdownMenuItem onClick={() => void onDuplicate()}>Duplicate</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setRenameOpen(true)}>Rename</DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push(`/editor/${resume.id}`)}>Download</DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push(`/editor/${resume.id}`)}>Publish</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onClick={() => setDeleteOpen(true)}>
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="flex gap-2 border-t px-4 py-3">
        <Button size="sm" render={<Link href={`/editor/${resume.id}`} />}>
          Edit
        </Button>
        <Button size="sm" variant="outline" render={<Link href={`/preview/${resume.id}`} />}>
          Preview
        </Button>
      </div>

      <Dialog open={renameOpen} onOpenChange={setRenameOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rename resume</DialogTitle>
          </DialogHeader>
          <Input value={title} onChange={(event) => setTitle(event.target.value)} />
          <DialogFooter>
            <Button onClick={() => void onRename()}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this resume?</AlertDialogTitle>
            <AlertDialogDescription>
              This cannot be undone. The resume and its public URL will be removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={() => void onDelete()}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </article>
  );
}
