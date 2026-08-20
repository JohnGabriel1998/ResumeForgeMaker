import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CheckStatus, ScoreCard } from "@/features/analysis";

export function statusLabel(status: CheckStatus) {
  if (status === "pass") return "✓";
  if (status === "warn") return "⚠";
  return "×";
}

export function ScoreRows({
  items,
  onFix,
}: {
  items: ScoreCard[];
  onFix?: (label: string) => void;
}) {
  return (
    <ul className="grid gap-2">
      {items.map((item) => (
        <li key={item.label} className="rounded-lg border px-3 py-2">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium">
              <span className="mr-2" aria-hidden>
                {statusLabel(item.status)}
              </span>
              {item.label}
            </p>
            <span className="text-sm tabular-nums text-muted-foreground">{item.score}</span>
          </div>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">{item.note}</p>
          {onFix && item.status !== "pass" ? (
            <Button type="button" size="sm" variant="ghost" className="mt-1 h-7 px-2" onClick={() => onFix(item.label)}>
              Fix
            </Button>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export function ProgressMeter({ percent, label }: { percent: number; label?: string }) {
  const value = Math.max(0, Math.min(100, percent));
  return (
    <div className="grid gap-1">
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{label ?? "Resume completion"}</span>
        <span className="font-medium">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
        <div className={cn("h-full rounded-full bg-foreground transition-[width]")} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export function StatusBadge({ status }: { status: CheckStatus }) {
  if (status === "pass") return <Badge variant="secondary">Ready</Badge>;
  if (status === "warn") return <Badge variant="outline">Improve</Badge>;
  return <Badge variant="destructive">Needs work</Badge>;
}
