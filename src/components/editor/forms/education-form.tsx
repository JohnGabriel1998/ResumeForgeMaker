"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { AddItemButton, EditorCard, EmptyHint, ItemToolbar } from "@/components/editor/item-toolbar";
import { createEducation, reorder } from "@/features/editor/factories";
import type { EducationItem } from "@/types/resume";

export function EducationForm({
  items,
  onChange,
}: {
  items: EducationItem[];
  onChange: (items: EducationItem[]) => void;
}) {
  const update = (index: number, next: EducationItem) => {
    onChange(items.map((item, current) => (current === index ? next : item)));
  };

  return (
    <div className="grid gap-3">
      {items.length === 0 ? <EmptyHint>Add schools, degrees, and relevant coursework.</EmptyHint> : null}
      {items.map((item, index) => (
        <EditorCard
          key={item.id}
          title={item.school || `Education ${index + 1}`}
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
          <Field label="School" htmlFor={`school-${item.id}`}>
            <Input
              id={`school-${item.id}`}
              value={item.school}
              onChange={(event) => update(index, { ...item, school: event.target.value })}
            />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Degree" htmlFor={`degree-${item.id}`}>
              <Input
                id={`degree-${item.id}`}
                value={item.degree}
                onChange={(event) => update(index, { ...item, degree: event.target.value })}
              />
            </Field>
            <Field label="Field of study" htmlFor={`field-${item.id}`}>
              <Input
                id={`field-${item.id}`}
                value={item.field}
                onChange={(event) => update(index, { ...item, field: event.target.value })}
              />
            </Field>
          </div>
          <Field label="Location" htmlFor={`edu-location-${item.id}`}>
            <Input
              id={`edu-location-${item.id}`}
              value={item.location}
              onChange={(event) => update(index, { ...item, location: event.target.value })}
            />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Start date" htmlFor={`edu-start-${item.id}`}>
              <Input
                id={`edu-start-${item.id}`}
                type="month"
                value={item.startDate}
                onChange={(event) => update(index, { ...item, startDate: event.target.value })}
              />
            </Field>
            <Field label="End date" htmlFor={`edu-end-${item.id}`}>
              <Input
                id={`edu-end-${item.id}`}
                type="month"
                disabled={item.current}
                value={item.current ? "" : item.endDate}
                onChange={(event) => update(index, { ...item, endDate: event.target.value })}
              />
            </Field>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <Checkbox
              checked={Boolean(item.current)}
              onCheckedChange={(checked) =>
                update(index, { ...item, current: Boolean(checked), endDate: checked ? "" : item.endDate })
              }
            />
            Current student
          </label>
          <Field label="Description" htmlFor={`edu-desc-${item.id}`}>
            <Textarea
              id={`edu-desc-${item.id}`}
              value={item.description}
              onChange={(event) => update(index, { ...item, description: event.target.value })}
            />
          </Field>
        </EditorCard>
      ))}
      <AddItemButton label="Add education" onClick={() => onChange([...items, createEducation()])} />
    </div>
  );
}
