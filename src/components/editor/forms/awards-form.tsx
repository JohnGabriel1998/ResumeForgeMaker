"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/ui/field";
import { AddItemButton, EditorCard, EmptyHint, ItemToolbar } from "@/components/editor/item-toolbar";
import { createAward, reorder } from "@/features/editor/factories";
import type { AwardItem } from "@/types/resume";

export function AwardsForm({
  items,
  onChange,
}: {
  items: AwardItem[];
  onChange: (items: AwardItem[]) => void;
}) {
  const update = (index: number, next: AwardItem) => {
    onChange(items.map((item, current) => (current === index ? next : item)));
  };

  return (
    <div className="grid gap-3">
      {items.length === 0 ? <EmptyHint>Add awards, honors, or notable recognition.</EmptyHint> : null}
      {items.map((item, index) => (
        <EditorCard
          key={item.id}
          title={item.name || `Award ${index + 1}`}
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
          <Field label="Award" htmlFor={`award-${item.id}`}>
            <Input
              id={`award-${item.id}`}
              value={item.name}
              onChange={(event) => update(index, { ...item, name: event.target.value })}
            />
          </Field>
          <Field label="Organization" htmlFor={`award-org-${item.id}`}>
            <Input
              id={`award-org-${item.id}`}
              value={item.organization}
              onChange={(event) => update(index, { ...item, organization: event.target.value })}
            />
          </Field>
          <Field label="Date" htmlFor={`award-date-${item.id}`}>
            <Input
              id={`award-date-${item.id}`}
              type="month"
              value={item.date}
              onChange={(event) => update(index, { ...item, date: event.target.value })}
            />
          </Field>
          <Field label="Description" htmlFor={`award-desc-${item.id}`}>
            <Textarea
              id={`award-desc-${item.id}`}
              value={item.description}
              onChange={(event) => update(index, { ...item, description: event.target.value })}
            />
          </Field>
        </EditorCard>
      ))}
      <AddItemButton label="Add award" onClick={() => onChange([...items, createAward()])} />
    </div>
  );
}
