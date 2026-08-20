"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-medium">Something went wrong</h1>
      <p className="max-w-md text-sm text-muted-foreground">
        The page failed to load. Try again, or return to the dashboard if you were editing a resume.
      </p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
