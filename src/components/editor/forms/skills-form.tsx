"use client";

import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AddItemButton, EditorCard, EmptyHint, ItemToolbar } from "@/components/editor/item-toolbar";
import { createSkill, reorder } from "@/features/editor/factories";
import { SKILL_CATALOG } from "@/features/analysis";
import type { SkillItem } from "@/types/resume";

const LEVELS: SkillItem["level"][] = ["beginner", "intermediate", "advanced", "expert"];

export function SkillsForm({
  items,
  onChange,
}: {
  items: SkillItem[];
  onChange: (items: SkillItem[]) => void;
}) {
  const update = (index: number, next: SkillItem) => {
    onChange(items.map((item, current) => (current === index ? next : item)));
  };

  return (
    <div className="grid gap-3">
      <div className="rounded-lg border p-3">
        <p className="text-xs font-medium">Add from catalog</p>
        <p className="mt-1 text-xs text-muted-foreground">Nothing is added until you click it.</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {Object.entries(SKILL_CATALOG).flatMap(([category, names]) =>
            names.map((name) => (
              <Button
                key={`${category}-${name}`}
                type="button"
                size="sm"
                variant="outline"
                className="h-7"
                disabled={items.some((item) => item.name.toLowerCase() === name.toLowerCase())}
                onClick={() =>
                  onChange([
                    ...items,
                    { ...createSkill(), name, category, level: "intermediate" },
                  ])
                }
              >
                {name}
              </Button>
            )),
          )}
        </div>
      </div>
      {items.length === 0 ? <EmptyHint>Group skills by category, such as Frontend or Backend. Avoid skill bars for ATS-friendly resumes.</EmptyHint> : null}
      {items.map((item, index) => (
        <EditorCard
          key={item.id}
          title={item.name || `Skill ${index + 1}`}
          toolbar={
            <ItemToolbar
              index={index}
              total={items.length}
              onMove={(from, to) => onChange(reorder(items, from, to))}
              onDuplicate={() =>
                onChange([
                  ...items.slice(0, index + 1),
                  { ...item, id: crypto.randomUUID() },
                  ...items.slice(index + 1),
                ])
              }
              onDelete={() => onChange(items.filter((entry) => entry.id !== item.id))}
            />
          }
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Skill" htmlFor={`skill-${item.id}`}>
              <Input
                id={`skill-${item.id}`}
                value={item.name}
                onChange={(event) => update(index, { ...item, name: event.target.value })}
              />
            </Field>
          <Field
            label="Category"
            htmlFor={`skill-cat-${item.id}`}
            hint="Examples: Frontend, Backend, Database, Tools"
          >
              <Input
                id={`skill-cat-${item.id}`}
                value={item.category}
                onChange={(event) => update(index, { ...item, category: event.target.value })}
              />
            </Field>
          </div>
          <Field label="Level" htmlFor={`skill-level-${item.id}`}>
            <Select
              value={item.level}
              onValueChange={(value) => {
                if (value) update(index, { ...item, level: value as SkillItem["level"] });
              }}
            >
              <SelectTrigger id={`skill-level-${item.id}`} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LEVELS.map((level) => (
                  <SelectItem key={level} value={level}>
                    {level[0]?.toUpperCase()}
                    {level.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </EditorCard>
      ))}
      <AddItemButton label="Add skill" onClick={() => onChange([...items, createSkill()])} />
    </div>
  );
}
