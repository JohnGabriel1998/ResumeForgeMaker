import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, markOnly = false }: { className?: string; markOnly?: boolean }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2 font-medium tracking-tight", className)}>
      <span className="flex size-7 items-center justify-center rounded-md bg-foreground text-[11px] font-semibold text-background">
        RF
      </span>
      {markOnly ? <span className="sr-only">ResumeForge</span> : <span>ResumeForge</span>}
    </Link>
  );
}
