"use client";

import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { AddItemButton, EditorCard, EmptyHint, ItemToolbar } from "@/components/editor/item-toolbar";
import { createCertification, reorder } from "@/features/editor/factories";
import type { CertificationItem } from "@/types/resume";

export function CertificationsForm({
  items,
  onChange,
}: {
  items: CertificationItem[];
  onChange: (items: CertificationItem[]) => void;
}) {
  const update = (index: number, next: CertificationItem) => {
    onChange(items.map((item, current) => (current === index ? next : item)));
  };

  return (
    <div className="grid gap-3">
      {items.length === 0 ? <EmptyHint>Add certifications that support the role you want.</EmptyHint> : null}
      {items.map((item, index) => (
        <EditorCard
          key={item.id}
          title={item.name || `Certification ${index + 1}`}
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
          <Field label="Certification" htmlFor={`cert-${item.id}`}>
            <Input
              id={`cert-${item.id}`}
              value={item.name}
              onChange={(event) => update(index, { ...item, name: event.target.value })}
            />
          </Field>
          <Field label="Issuer" htmlFor={`cert-issuer-${item.id}`}>
            <Input
              id={`cert-issuer-${item.id}`}
              value={item.issuer}
              onChange={(event) => update(index, { ...item, issuer: event.target.value })}
            />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Date" htmlFor={`cert-date-${item.id}`}>
              <Input
                id={`cert-date-${item.id}`}
                type="month"
                value={item.date}
                onChange={(event) => update(index, { ...item, date: event.target.value })}
              />
            </Field>
            <Field label="URL" htmlFor={`cert-url-${item.id}`}>
              <Input
                id={`cert-url-${item.id}`}
                value={item.url}
                onChange={(event) => update(index, { ...item, url: event.target.value })}
              />
            </Field>
          </div>
        </EditorCard>
      ))}
      <AddItemButton label="Add certification" onClick={() => onChange([...items, createCertification()])} />
    </div>
  );
}
