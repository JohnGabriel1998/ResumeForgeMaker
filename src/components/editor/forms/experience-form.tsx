"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AddItemButton, EditorCard, EmptyHint, ItemToolbar } from "@/components/editor/item-toolbar";
import { createExperience, reorder } from "@/features/editor/factories";
import { EMPLOYMENT_TYPES, type ExperienceItem } from "@/types/resume";

export function ExperienceForm({
  items,
  onChange,
}: {
  items: ExperienceItem[];
  onChange: (items: ExperienceItem[]) => void;
}) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const update = (index: number, next: ExperienceItem) => {
    onChange(items.map((item, current) => (current === index ? next : item)));
  };

  return (
    <div className="grid gap-3">
      {items.length === 0 ? (
        <EmptyHint>Add your work experience, starting with the most recent role. Strong bullets = action + technology + contribution + result — but never invent numbers.</EmptyHint>
      ) : null}
      {items.map((item, index) => (
        <EditorCard
          key={item.id}
          title={item.position || item.company || `Experience ${index + 1}`}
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
              dragHandleProps={{
                draggable: true,
                onDragStart: () => setDragIndex(index),
                onDragEnd: () => setDragIndex(null),
              }}
            />
          }
          className={dragIndex === index ? "opacity-60" : undefined}
        >
          <div
            onDragOver={(event) => {
              event.preventDefault();
              if (dragIndex === null || dragIndex === index) return;
              onChange(reorder(items, dragIndex, index));
              setDragIndex(index);
            }}
            className="grid gap-3"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Position" htmlFor={`position-${item.id}`}>
                <Input
                  id={`position-${item.id}`}
                  value={item.position}
                  onChange={(event) => update(index, { ...item, position: event.target.value })}
                />
              </Field>
              <Field label="Company" htmlFor={`company-${item.id}`}>
                <Input
                  id={`company-${item.id}`}
                  value={item.company}
                  onChange={(event) => update(index, { ...item, company: event.target.value })}
                />
              </Field>
            </div>
            <Field label="Location" htmlFor={`location-${item.id}`}>
              <Input
                id={`location-${item.id}`}
                value={item.location}
                onChange={(event) => update(index, { ...item, location: event.target.value })}
              />
            </Field>
            <Field label="Employment type" htmlFor={`employment-${item.id}`}>
              <Select
                value={item.employmentType || undefined}
                onValueChange={(value) => {
                  if (value) update(index, { ...item, employmentType: value });
                }}
              >
                <SelectTrigger id={`employment-${item.id}`} className="w-full">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {EMPLOYMENT_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Start date" htmlFor={`start-${item.id}`}>
                <Input
                  id={`start-${item.id}`}
                  type="month"
                  value={item.startDate}
                  onChange={(event) => update(index, { ...item, startDate: event.target.value })}
                />
              </Field>
              <Field label="End date" htmlFor={`end-${item.id}`}>
                <Input
                  id={`end-${item.id}`}
                  type="month"
                  disabled={item.current}
                  value={item.current ? "" : item.endDate}
                  onChange={(event) => update(index, { ...item, endDate: event.target.value })}
                />
              </Field>
            </div>
            <label className="flex items-center gap-2 text-sm">
              <Checkbox
                checked={item.current}
                onCheckedChange={(checked) =>
                  update(index, { ...item, current: Boolean(checked), endDate: checked ? "" : item.endDate })
                }
              />
              Current position
            </label>
            <Field
              label="Technologies used"
              htmlFor={`tech-${item.id}`}
              hint="Comma-separated. Only list tools you used on this role."
            >
              <Input
                id={`tech-${item.id}`}
                value={(item.technologies ?? []).join(", ")}
                onChange={(event) =>
                  update(index, {
                    ...item,
                    technologies: event.target.value.split(",").map((entry) => entry.trim()).filter(Boolean),
                  })
                }
              />
            </Field>
            <p className="text-xs text-muted-foreground">
              What did you do? What technology did you use? What problem did you solve? What was your contribution? What was the result if you have one?
            </p>
            <Field label="Description" htmlFor={`desc-${item.id}`}>
              <Textarea
                id={`desc-${item.id}`}
                value={item.description}
                onChange={(event) => update(index, { ...item, description: event.target.value })}
              />
            </Field>
            <Field
              label="Achievements"
              htmlFor={`ach-${item.id}`}
              hint="One achievement per line."
            >
              <Textarea
                id={`ach-${item.id}`}
                rows={5}
                value={item.achievements.join("\n")}
                onChange={(event) =>
                  update(index, { ...item, achievements: event.target.value.split("\n") })
                }
              />
            </Field>
          </div>
        </EditorCard>
      ))}
      <AddItemButton label="Add experience" onClick={() => onChange([...items, createExperience()])} />
    </div>
  );
}
