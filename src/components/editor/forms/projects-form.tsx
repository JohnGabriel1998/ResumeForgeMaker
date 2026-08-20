"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/ui/field";
import { AddItemButton, EditorCard, EmptyHint, ItemToolbar } from "@/components/editor/item-toolbar";
import { createProject, reorder } from "@/features/editor/factories";
import type { ProjectItem } from "@/types/resume";

export function ProjectsForm({
  items,
  onChange,
}: {
  items: ProjectItem[];
  onChange: (items: ProjectItem[]) => void;
}) {
  const update = (index: number, next: ProjectItem) => {
    onChange(items.map((item, current) => (current === index ? next : item)));
  };

  return (
    <div className="grid gap-3">
      {items.length === 0 ? <EmptyHint>Add projects that show how you build and ship software.</EmptyHint> : null}
      {items.map((item, index) => (
        <EditorCard
          key={item.id}
          title={item.name || `Project ${index + 1}`}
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
          <Field label="Project name" htmlFor={`project-${item.id}`}>
            <Input
              id={`project-${item.id}`}
              value={item.name}
              onChange={(event) => update(index, { ...item, name: event.target.value })}
            />
          </Field>
          <Field label="Your role" htmlFor={`project-role-${item.id}`}>
            <Input
              id={`project-role-${item.id}`}
              value={item.role ?? ""}
              onChange={(event) => update(index, { ...item, role: event.target.value })}
            />
          </Field>
          <Field label="Description" htmlFor={`project-desc-${item.id}`}>
            <Textarea
              id={`project-desc-${item.id}`}
              value={item.description}
              onChange={(event) => update(index, { ...item, description: event.target.value })}
            />
          </Field>
          <Field
            label="Technologies"
            htmlFor={`project-tech-${item.id}`}
            hint="Comma-separated, for example: TypeScript, React, PostgreSQL"
          >
            <Input
              id={`project-tech-${item.id}`}
              value={item.technologies.join(", ")}
              onChange={(event) =>
                update(index, {
                  ...item,
                  technologies: event.target.value.split(",").map((entry) => entry.trim()).filter(Boolean),
                })
              }
            />
          </Field>
          <Field label="Features" htmlFor={`project-feat-${item.id}`}>
            <Textarea
              id={`project-feat-${item.id}`}
              value={item.features ?? ""}
              onChange={(event) => update(index, { ...item, features: event.target.value })}
            />
          </Field>
          <Field label="Challenges" htmlFor={`project-chal-${item.id}`}>
            <Textarea
              id={`project-chal-${item.id}`}
              value={item.challenges ?? ""}
              onChange={(event) => update(index, { ...item, challenges: event.target.value })}
            />
          </Field>
          <Field label="Your contribution" htmlFor={`project-con-${item.id}`}>
            <Textarea
              id={`project-con-${item.id}`}
              value={item.contribution ?? ""}
              onChange={(event) => update(index, { ...item, contribution: event.target.value })}
            />
          </Field>
          <Field
            label="Result"
            htmlFor={`project-res-${item.id}`}
            hint="Only include an outcome you can honestly claim."
          >
            <Textarea
              id={`project-res-${item.id}`}
              value={item.result ?? ""}
              onChange={(event) => update(index, { ...item, result: event.target.value })}
            />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="URL" htmlFor={`project-url-${item.id}`}>
              <Input
                id={`project-url-${item.id}`}
                value={item.url}
                onChange={(event) => update(index, { ...item, url: event.target.value })}
              />
            </Field>
            <Field label="GitHub URL" htmlFor={`project-git-${item.id}`}>
              <Input
                id={`project-git-${item.id}`}
                value={item.githubUrl}
                onChange={(event) => update(index, { ...item, githubUrl: event.target.value })}
              />
            </Field>
          </div>
        </EditorCard>
      ))}
      <AddItemButton label="Add project" onClick={() => onChange([...items, createProject()])} />
    </div>
  );
}
