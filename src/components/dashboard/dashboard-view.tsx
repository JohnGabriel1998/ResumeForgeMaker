"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { ResumeCard } from "@/components/dashboard/resume-card";
import { EmptyResumes } from "@/components/dashboard/empty-resumes";
import { CreateResumeDialog } from "@/components/dashboard/create-resume-dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { ResumeListItem } from "@/types/resume";

export function DashboardView({
  resumes,
  local = false,
  onLocalChange,
  description = "Create, search, and manage every resume in your account.",
}: {
  resumes: ResumeListItem[];
  local?: boolean;
  onLocalChange?: () => void;
  description?: string;
}) {
  const [query, setQuery] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return resumes;
    return resumes.filter((resume) =>
      [resume.title, resume.fullName, resume.professionalTitle, resume.template]
        .join(" ")
        .toLowerCase()
        .includes(needle),
    );
  }, [query, resumes]);

  const recent = filtered.slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 p-4 md:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-medium tracking-tight">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>Create Resume</Button>
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search resumes"
          className="pl-8"
          aria-label="Search resumes"
        />
      </div>

      {resumes.length === 0 ? (
        <EmptyResumes onCreate={() => setCreateOpen(true)} />
      ) : (
        <>
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold">Recent</h2>
              <Button variant="ghost" size="sm" render={<Link href="/templates" />}>
                Browse templates
              </Button>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {recent.map((resume) => (
                <ResumeCard key={resume.id} resume={resume} local={local} onLocalChange={onLocalChange} />
              ))}
            </div>
          </section>
          <section>
            <h2 className="mb-4 text-sm font-semibold">All resumes</h2>
            {filtered.length === 0 ? (
              <p className="text-sm text-muted-foreground">No resumes match “{query}”.</p>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {filtered.map((resume) => (
                  <ResumeCard key={`all-${resume.id}`} resume={resume} local={local} onLocalChange={onLocalChange} />
                ))}
              </div>
            )}
          </section>
        </>
      )}

      <CreateResumeDialog open={createOpen} onOpenChange={setCreateOpen} signedIn={!local} />
    </div>
  );
}
