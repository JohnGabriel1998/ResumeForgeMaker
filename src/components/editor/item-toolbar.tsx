"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { GripVertical, Plus, Copy, Trash2, ChevronUp, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ItemToolbar({
  index,
  total,
  onMove,
  onDuplicate,
  onDelete,
  dragHandleProps,
}: {
  index: number;
  total: number;
  onMove: (from: number, to: number) => void;
  onDuplicate: () => void;
  onDelete: () => void;
  dragHandleProps?: HTMLAttributes<HTMLButtonElement>;
}) {
  return (
    <div className="flex items-center gap-0.5">
      <button
        type="button"
        className="inline-flex size-7 cursor-grab items-center justify-center rounded-md text-muted-foreground hover:bg-muted"
        aria-label="Drag to reorder"
        {...dragHandleProps}
      >
        <GripVertical className="size-3.5" />
      </button>
      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        aria-label="Move up"
        disabled={index === 0}
        onClick={() => onMove(index, index - 1)}
      >
        <ChevronUp />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        aria-label="Move down"
        disabled={index === total - 1}
        onClick={() => onMove(index, index + 1)}
      >
        <ChevronDown />
      </Button>
      <Button type="button" variant="ghost" size="icon-xs" aria-label="Duplicate" onClick={onDuplicate}>
        <Copy />
      </Button>
      <Button type="button" variant="ghost" size="icon-xs" aria-label="Delete" onClick={onDelete}>
        <Trash2 />
      </Button>
    </div>
  );
}

export function EditorCard({
  title,
  toolbar,
  children,
  className,
}: {
  title: string;
  toolbar: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-xl border bg-background", className)}>
      <div className="flex items-center justify-between gap-2 border-b px-3 py-2">
        <h3 className="truncate text-sm font-medium">{title}</h3>
        {toolbar}
      </div>
      <div className="grid gap-3 p-3">{children}</div>
    </section>
  );
}

export function AddItemButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <Button type="button" variant="outline" onClick={onClick} className="w-full">
      <Plus data-icon="inline-start" />
      {label}
    </Button>
  );
}

export function EmptyHint({ children }: { children: ReactNode }) {
  return <p className="rounded-lg border border-dashed px-3 py-6 text-center text-sm text-muted-foreground">{children}</p>;
}
