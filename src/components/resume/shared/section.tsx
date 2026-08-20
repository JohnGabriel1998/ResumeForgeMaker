import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function ResumeSection({
  title,
  children,
  className,
  accent,
  uppercase = true,
}: {
  title: string;
  children: ReactNode;
  className?: string;
  accent?: boolean;
  uppercase?: boolean;
}) {
  if (!children) {
    return null;
  }

  return (
    <section className={cn("resume-section break-inside-avoid", className)}>
      <h2
        className={cn(
          "resume-heading mb-[0.45em] text-[length:var(--resume-heading-size)] font-semibold",
          uppercase ? "tracking-[0.08em] uppercase" : "tracking-normal",
          accent && "border-b pb-[0.2em]",
        )}
        style={accent ? { borderColor: "var(--resume-color)" } : undefined}
      >
        {title}
      </h2>
      <div className="resume-section-body">{children}</div>
    </section>
  );
}

export function EntryTitle({
  title,
  subtitle,
  meta,
}: {
  title: string;
  subtitle?: string;
  meta?: string;
}) {
  return (
    <div className="mb-[0.2em] flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
      <div>
        <h3 className="font-semibold">{title}</h3>
        {subtitle ? <p className="text-[0.95em] opacity-90">{subtitle}</p> : null}
      </div>
      {meta ? <p className="shrink-0 text-[0.9em] opacity-75">{meta}</p> : null}
    </div>
  );
}

export function BulletList({ items }: { items: string[] }) {
  const cleaned = items.map((item) => item.trim()).filter(Boolean);
  if (cleaned.length === 0) {
    return null;
  }

  return (
    <ul className="mt-[0.15em] list-disc space-y-[0.12em] pl-[1.15em]">
      {cleaned.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
