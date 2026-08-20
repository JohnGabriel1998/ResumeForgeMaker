"use client";

import { useEffect, useState } from "react";
import { DashboardView } from "@/components/dashboard/dashboard-view";
import { listLocalResumes, toResumeListItem } from "@/lib/storage/local-resumes";
import type { ResumeListItem } from "@/types/resume";

export function GuestDashboard() {
  const [resumes, setResumes] = useState<ResumeListItem[]>([]);

  const refresh = () => {
    setResumes(listLocalResumes().map(toResumeListItem));
  };

  useEffect(() => {
    refresh();
  }, []);

  return (
    <DashboardView
      resumes={resumes}
      local
      onLocalChange={refresh}
      description="Create and edit resumes without an account. Everything is saved in this browser."
    />
  );
}
