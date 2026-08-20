"use client";

import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AddItemButton, EditorCard, EmptyHint, ItemToolbar } from "@/components/editor/item-toolbar";
import { LANGUAGE_LEVELS } from "@/components/resume/shared/helpers";
import { createLanguage, reorder } from "@/features/editor/factories";
import type { LanguageItem } from "@/types/resume";

export function LanguagesForm({
  items,
  onChange,
}: {
  items: LanguageItem[];
  onChange: (items: LanguageItem[]) => void;
}) {
  const update = (index: number, next: LanguageItem) => {
    onChange(items.map((item, current) => (current === index ? next : item)));
  };

  return (
    <div className="grid gap-3">
      {items.length === 0 ? <EmptyHint>Add languages and your working proficiency.</EmptyHint> : null}
      {items.map((item, index) => (
        <EditorCard
          key={item.id}
          title={item.name || `Language ${index + 1}`}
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
          <Field label="Language" htmlFor={`lang-${item.id}`}>
            <Input
              id={`lang-${item.id}`}
              value={item.name}
              onChange={(event) => update(index, { ...item, name: event.target.value })}
            />
          </Field>
          <Field label="Proficiency" htmlFor={`lang-level-${item.id}`}>
            <Select
              value={item.proficiency}
              onValueChange={(value) => {
                if (value) update(index, { ...item, proficiency: value as LanguageItem["proficiency"] });
              }}
            >
              <SelectTrigger id={`lang-level-${item.id}`} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(LANGUAGE_LEVELS).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field label="Detail" htmlFor={`lang-detail-${item.id}`} hint="Optional. Example: JLPT N4">
            <Input
              id={`lang-detail-${item.id}`}
              value={item.detail ?? ""}
              onChange={(event) => update(index, { ...item, detail: event.target.value })}
            />
          </Field>
        </EditorCard>
      ))}
      <AddItemButton label="Add language" onClick={() => onChange([...items, createLanguage()])} />
    </div>
  );
}
