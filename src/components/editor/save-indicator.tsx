"use client";

import { Check, CloudOff, Loader2 } from "lucide-react";
import { formatSavedAt } from "@/lib/format";
import type { SaveStatus } from "@/features/editor/use-resume-editor";

export function SaveIndicator({
  status,
  savedAt,
  error,
}: {
  status: SaveStatus;
  savedAt: Date;
  error: string | null;
}) {
  if (status === "saving") {
    return (
      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Loader2 className="size-3.5 animate-spin" />
        Saving...
      </p>
    );
  }

  if (status === "error") {
    return (
      <p className="flex items-center gap-1.5 text-xs text-destructive">
        <CloudOff className="size-3.5" />
        {error ?? "Save failed"}
      </p>
    );
  }

  if (status === "unsaved") {
    return <p className="text-xs text-muted-foreground">Unsaved changes</p>;
  }

  return (
    <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
      <Check className="size-3.5" />
      {formatSavedAt(savedAt)}
    </p>
  );
}
