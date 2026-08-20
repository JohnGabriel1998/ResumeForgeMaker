"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Download,
  Expand,
  Eye,
  Globe,
  Redo2,
  Save,
  Shrink,
  Undo2,
  Printer,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SaveIndicator } from "@/components/editor/save-indicator";
import { downloadResumePdf, printResume } from "@/lib/pdf/print";
import type { useResumeEditor } from "@/features/editor/use-resume-editor";

type Editor = ReturnType<typeof useResumeEditor>;

export function EditorToolbar({
  editor,
  onPublish,
  onAnalyze,
  completion,
}: {
  editor: Editor;
  onPublish: () => void;
  onAnalyze?: () => void;
  completion?: number;
}) {
  return (
    <header className="no-print flex h-14 items-center gap-2 border-b bg-background px-3">
      <Button variant="ghost" size="icon-sm" render={<Link href="/dashboard" />} aria-label="Back to dashboard">
        <ArrowLeft />
      </Button>
      <Input
        aria-label="Resume title"
        value={editor.title}
        onChange={(event) => editor.setTitle(event.target.value)}
        className="h-8 max-w-[220px] border-transparent bg-transparent font-medium shadow-none"
      />
      <SaveIndicator status={editor.saveStatus} savedAt={editor.lastSavedAt} error={editor.saveError} />
      {typeof completion === "number" ? (
        <p className="hidden text-xs text-muted-foreground sm:block">{completion}% complete</p>
      ) : null}
      <div className="ml-auto flex items-center gap-1">
        <Button variant="ghost" size="icon-sm" aria-label="Undo" disabled={!editor.canUndo} onClick={editor.undo}>
          <Undo2 />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Redo" disabled={!editor.canRedo} onClick={editor.redo}>
          <Redo2 />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Save" onClick={() => void editor.saveNow()}>
          <Save />
        </Button>
        <Button
          variant={editor.previewMode ? "secondary" : "ghost"}
          size="icon-sm"
          aria-label="Preview mode"
          onClick={() => editor.setPreviewMode(!editor.previewMode)}
        >
          <Eye />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={editor.fullScreen ? "Exit full screen" : "Full screen"}
          onClick={() => editor.setFullScreen(!editor.fullScreen)}
        >
          {editor.fullScreen ? <Shrink /> : <Expand />}
        </Button>
        <Button variant="ghost" size="sm" onClick={onAnalyze} className="hidden lg:inline-flex">
          Analysis
        </Button>
        <Button variant="ghost" size="sm" onClick={printResume} className="hidden sm:inline-flex">
          <Printer data-icon="inline-start" />
          Print
        </Button>
        <Button variant="outline" size="sm" onClick={() => void downloadResumePdf(editor.resume.content.personal.fullName || editor.title)}>
          <Download data-icon="inline-start" />
          PDF
        </Button>
        <Button size="sm" onClick={onPublish}>
          <Globe data-icon="inline-start" />
          {editor.resume.isPublished ? "Published" : "Publish"}
        </Button>
      </div>
    </header>
  );
}
