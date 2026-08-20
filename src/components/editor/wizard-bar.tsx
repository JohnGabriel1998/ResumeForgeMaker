"use client";

import { Button } from "@/components/ui/button";
import { ProgressMeter } from "@/components/editor/score-rows";
import { WIZARD_STEPS, type WizardStep, type WizardStepId } from "@/features/editor/wizard";
import { cn } from "@/lib/utils";

export function WizardBar({
  steps = WIZARD_STEPS,
  stepId,
  percent,
  onSelect,
  onPrev,
  onNext,
  onSkip,
  onExit,
  onPreview,
  onSave,
  onDownload,
}: {
  steps?: WizardStep[];
  stepId: WizardStepId;
  percent: number;
  onSelect: (id: WizardStepId) => void;
  onPrev: () => void;
  onNext: () => void;
  onSkip: () => void;
  onExit: () => void;
  onPreview: () => void;
  onSave: () => void;
  onDownload?: () => void;
}) {
  const index = steps.findIndex((step) => step.id === stepId);
  const step = steps[index] ?? steps[0];
  const isLast = index === steps.length - 1;
  const isPdf = step?.id === "pdf";

  return (
    <div className="border-b bg-background px-3 py-3">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-medium">
            Step {index + 1} of {steps.length}
            {step ? ` · ${step.label}` : ""}
          </p>
          <p className="text-xs text-muted-foreground">
            {step?.hint ? `${step.hint}. ` : ""}
            You can exit the guide anytime and keep editing.
          </p>
        </div>
        <div className="w-full max-w-xs sm:w-56">
          <ProgressMeter percent={percent} />
        </div>
      </div>
      <ol className="flex gap-1 overflow-x-auto pb-2">
        {steps.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onSelect(item.id)}
              className={cn(
                "rounded-full px-2.5 py-1 text-xs whitespace-nowrap",
                item.id === stepId ? "bg-foreground text-background" : "bg-muted text-muted-foreground hover:bg-muted/80",
              )}
            >
              {item.number} {item.label}
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-2 flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={onPrev} disabled={index <= 0}>
          Previous
        </Button>
        <Button type="button" size="sm" onClick={isPdf && onDownload ? onDownload : onNext}>
          {isPdf ? "PDFをダウンロード" : isLast ? "Finish" : "Save & Continue"}
        </Button>
        {step?.skippable ? (
          <Button type="button" variant="ghost" size="sm" onClick={onSkip}>
            Skip
          </Button>
        ) : null}
        <Button type="button" variant="ghost" size="sm" onClick={onSave}>
          Save draft
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={onPreview}>
          Preview
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={onExit}>
          Exit guide
        </Button>
      </div>
    </div>
  );
}
