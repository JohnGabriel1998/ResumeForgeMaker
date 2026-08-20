"use client";

import { Eye, EyeOff } from "lucide-react";
import { SECTION_ICONS, SECTION_LABELS, REQUIRED_SECTIONS } from "@/lib/resume/sections";
import { reorder } from "@/features/editor/factories";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ResumeContent, SectionKey } from "@/types/resume";
import { useState } from "react";

export function SectionNav({
  content,
  activeSection,
  onSelect,
  onChange,
}: {
  content: ResumeContent;
  activeSection: SectionKey;
  onSelect: (section: SectionKey) => void;
  onChange: (content: ResumeContent) => void;
}) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const toggleVisibility = (key: SectionKey) => {
    if (REQUIRED_SECTIONS.includes(key)) return;
    const hidden = content.hiddenSections.includes(key)
      ? content.hiddenSections.filter((item) => item !== key)
      : [...content.hiddenSections, key];
    onChange({ ...content, hiddenSections: hidden });
  };

  return (
    <nav aria-label="Resume sections" className="grid gap-1">
      {content.sectionOrder.map((key, index) => {
        const Icon = SECTION_ICONS[key];
        const hidden = content.hiddenSections.includes(key);
        return (
          <div
            key={key}
            className={cn(
              "flex items-center rounded-lg",
              dragIndex === index && "opacity-50",
            )}
            onDragOver={(event) => {
              event.preventDefault();
              if (dragIndex === null || dragIndex === index) return;
              onChange({
                ...content,
                sectionOrder: reorder(content.sectionOrder, dragIndex, index),
              });
              setDragIndex(index);
            }}
          >
            <button
              type="button"
              draggable
              onDragStart={() => setDragIndex(index)}
              onDragEnd={() => setDragIndex(null)}
              onClick={() => onSelect(key)}
              className={cn(
                "flex min-w-0 flex-1 items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors",
                activeSection === key
                  ? "bg-foreground text-background"
                  : "hover:bg-muted",
                hidden && activeSection !== key && "text-muted-foreground",
              )}
            >
              <Icon className="size-4 shrink-0" />
              <span className="truncate">{SECTION_LABELS[key]}</span>
            </button>
            {REQUIRED_SECTIONS.includes(key) ? null : (
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                aria-label={hidden ? `Show ${SECTION_LABELS[key]}` : `Hide ${SECTION_LABELS[key]}`}
                onClick={() => toggleVisibility(key)}
              >
                {hidden ? <EyeOff /> : <Eye />}
              </Button>
            )}
          </div>
        );
      })}
    </nav>
  );
}
