"use client";

import { FilePlus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyResumes({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-16 text-center">
      <FilePlus className="mb-4 size-8 text-muted-foreground" />
      <h2 className="text-lg font-medium">No resumes yet</h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Create your first resume to open the editor. No account needed.
      </p>
      <Button className="mt-6" onClick={onCreate}>
        Create Resume
      </Button>
    </div>
  );
}
