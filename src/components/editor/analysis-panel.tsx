"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ProgressMeter, ScoreRows, statusLabel } from "@/components/editor/score-rows";
import { analyzeResume, reviewItems, type AnalysisIssue } from "@/features/analysis";
import { COMPANY_TYPES, TARGET_POSITIONS, type Resume, type ResumeContent, type SectionKey } from "@/types/resume";
import type { WizardStepId } from "@/features/editor/wizard";

const FIXABLE_SECTIONS: SectionKey[] = [
  "personal",
  "summary",
  "experience",
  "skills",
  "projects",
  "education",
  "languages",
];

function isFixableSection(section: AnalysisIssue["section"]): section is SectionKey {
  return FIXABLE_SECTIONS.includes(section as SectionKey);
}

export function AnalysisPanel({
  resume,
  focus = "review",
  onChange,
  onFix,
  onAcceptSummary,
}: {
  resume: Resume;
  focus?: WizardStepId | "analysis";
  onChange: (content: ResumeContent | ((prev: ResumeContent) => ResumeContent)) => void;
  onFix: (section: SectionKey) => void;
  onAcceptSummary: (next: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const analysis = useMemo(() => analyzeResume(resume), [resume]);
  const prefs = resume.content.preferences ?? {
    targetPosition: "Software Engineer",
    companyType: "",
    jobDescription: "",
    showNativeName: true,
    showKanaName: true,
    showBirthDate: false,
    showGender: false,
    showNationality: false,
    showVisa: false,
  };

  const patchPrefs = (partial: Partial<ResumeContent["preferences"]>) => {
    onChange((prev) => ({ ...prev, preferences: { ...prev.preferences, ...partial } }));
  };

  const run = () => {
    setBusy(true);
    window.setTimeout(() => setBusy(false), 350);
  };

  const showJapanese = focus === "japanese" || focus === "analysis" || focus === "review";
  const showAts = focus === "ats" || focus === "analysis" || focus === "review";
  const showJob = focus === "job" || focus === "analysis" || focus === "review";
  const showReview = focus === "review" || focus === "analysis";
  const showCoach = focus === "summary" || focus === "analysis" || focus === "review";
  const heading =
    focus === "japanese"
      ? { title: "日本語チェック", detail: "Japanese / business-language check. Recruiter-style estimate only — not a hiring prediction." }
      : focus === "job"
        ? { title: "求人票とのマッチング", detail: "Job description matching. Compared only against skills and experience you already entered." }
        : focus === "ats"
          ? { title: "ATSチェック", detail: "ATS / readability check. Guidance only — not a guarantee of ATS results." }
          : focus === "review"
            ? { title: "最終確認", detail: "Final recruiter review. Scores use the text you entered and never invent experience." }
            : { title: "Resume readiness", detail: "Guidance only — not a guarantee of ATS results or employment. Scores use the text you entered and never invent experience." };

  return (
    <div className="grid gap-6">
      <section className="grid gap-2">
        <h2 className="text-sm font-semibold">{heading.title}</h2>
        <p className="text-xs text-muted-foreground">{heading.detail}</p>
        <ProgressMeter percent={analysis.completion} />
        <Button type="button" size="sm" variant="outline" onClick={run} disabled={busy}>
          {busy ? "Analyzing resume..." : "Refresh analysis"}
        </Button>
      </section>

      {showCoach ? (
        <section className="grid gap-2">
          <h3 className="text-sm font-semibold">Resume coach · Summary</h3>
          <ScoreRows items={analysis.coach} onFix={() => onFix("summary")} />
          {analysis.summarySuggestion ? (
            <div className="rounded-lg border p-3">
              <p className="text-xs font-medium">Suggested improvement</p>
              <p className="mt-1 text-sm leading-6">{analysis.summarySuggestion}</p>
              <div className="mt-2 flex gap-2">
                <Button type="button" size="sm" onClick={() => onAcceptSummary(analysis.summarySuggestion ?? "")}>
                  Accept suggestion
                </Button>
                <Button type="button" size="sm" variant="ghost" onClick={() => onFix("summary")}>
                  Edit manually
                </Button>
              </div>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">No rewrite is suggested. Keep using only facts you can stand behind.</p>
          )}
        </section>
      ) : null}

      {focus === "experience" || focus === "analysis" ? (
        <section className="grid gap-3">
          <h3 className="text-sm font-semibold">Experience quality</h3>
          {analysis.experience.length === 0 ? (
            <p className="text-sm text-muted-foreground">Information not provided.</p>
          ) : (
            analysis.experience.map((item) => (
              <div key={item.id} className="rounded-lg border p-3">
                <p className="mb-2 text-sm font-medium">{item.company}</p>
                <ScoreRows items={item.scores} onFix={() => onFix("experience")} />
                {item.suggestion ? (
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">Suggested wording using your own technologies: {item.suggestion}</p>
                ) : null}
              </div>
            ))
          )}
        </section>
      ) : null}

      {showAts ? (
        <section className="grid gap-2">
          <h3 className="text-sm font-semibold">ATS analysis</h3>
          <ScoreRows items={analysis.readiness} />
          <h4 className="pt-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Categories</h4>
          <ScoreRows items={analysis.categories} onFix={(label) => {
            const map: Record<string, SectionKey> = {
              "Contact information": "personal",
              Skills: "skills",
              Experience: "experience",
              Projects: "projects",
              Education: "education",
              Keywords: "skills",
            };
            onFix(map[label] ?? "summary");
          }} />
          <div className="grid gap-2 sm:grid-cols-2">
            <div>
              <p className="mb-1 text-xs font-medium">Matched keywords</p>
              <ul className="text-sm">
                {analysis.keywords.matched.length ? analysis.keywords.matched.map((item) => <li key={item}>✓ {item}</li>) : <li className="text-muted-foreground">None detected yet.</li>}
              </ul>
            </div>
            <div>
              <p className="mb-1 text-xs font-medium">Potentially missing</p>
              <ul className="text-sm">
                {analysis.keywords.missing.map((item) => (
                  <li key={item}>⚠ {item} — consider adding this if you have genuine experience with it.</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      {showJapanese ? (
        <section className="grid gap-2">
          <h3 className="text-sm font-semibold">Japanese recruiter review</h3>
          <p className="text-xs text-muted-foreground">
            Recruiter-style assessment / resume readiness estimate. Not a prediction that you will be hired.
          </p>
          <p className="text-lg font-medium">★ {analysis.japaneseOverall.toFixed(0)} / 100</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Target position">
              <Select value={prefs.targetPosition} onValueChange={(value) => {
                if (value) patchPrefs({ targetPosition: value });
              }}>
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {TARGET_POSITIONS.map((item) => (
                    <SelectItem key={item} value={item}>{item}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label="Company type">
              <Select
                value={prefs.companyType || "unset"}
                onValueChange={(value) => patchPrefs({ companyType: !value || value === "unset" ? "" : value })}
              >
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="unset">Not specified</SelectItem>
                  {COMPANY_TYPES.map((item) => (
                    <SelectItem key={item} value={item}>{item}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>
          <ScoreRows items={analysis.japaneseReview} />
          {analysis.languageSuggestions.length ? (
            <div className="grid gap-2">
              <h4 className="text-xs font-semibold">日本語チェック</h4>
              {analysis.languageSuggestions.map((item, index) => (
                <div key={index} className="rounded-lg border p-3 text-sm">
                  <p className="text-xs text-muted-foreground">Original</p>
                  <p>{item.original}</p>
                  <p className="mt-2 text-xs text-muted-foreground">Suggested version</p>
                  <p>{item.suggested}</p>
                  <p className="mt-2 text-xs text-muted-foreground">Why: {item.why}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">No Japanese phrasing issues were flagged in the current text.</p>
          )}
        </section>
      ) : null}

      {showJob ? (
        <section className="grid gap-2">
          <h3 className="text-sm font-semibold">Job matcher</h3>
          <Field label="Paste job description" hint="Compared only against skills and experience you already entered.">
            <Textarea
              rows={8}
              value={prefs.jobDescription}
              onChange={(event) => patchPrefs({ jobDescription: event.target.value })}
              placeholder="Paste the job posting here"
            />
          </Field>
          {analysis.jobMatch ? (
            <>
              <p className="text-lg font-medium">Match {analysis.jobMatch.overall}%</p>
              <ScoreRows items={analysis.jobMatch.breakdown} />
              <p className="text-xs font-medium">Strong matches</p>
              <ul className="text-sm">{analysis.jobMatch.matched.map((item) => <li key={item}>✓ {item}</li>)}</ul>
              <p className="text-xs font-medium">Potential gaps</p>
              <ul className="text-sm">{analysis.jobMatch.gaps.map((item) => <li key={item}>⚠ {item}</li>)}</ul>
              <p className="text-xs font-medium">Recommendations</p>
              <ul className="list-disc space-y-1 pl-4 text-sm">
                {analysis.jobMatch.recommendations.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">Paste a job description to compare. Empty descriptions cannot be analyzed.</p>
          )}
        </section>
      ) : null}

      {showReview ? (
        <section className="grid gap-2">
          <h3 className="text-sm font-semibold">Final resume review</h3>
          <ul className="grid gap-2">
            {reviewItems(analysis).map((item) => {
              const section = item.section;
              return (
                <li key={item.id} className="flex items-start justify-between gap-2 rounded-lg border px-3 py-2">
                  <div>
                    <p className="text-sm font-medium">
                      {statusLabel(item.status)} {item.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{item.detail}</p>
                  </div>
                  {item.status !== "pass" && isFixableSection(section) ? (
                    <Button type="button" size="sm" variant="outline" onClick={() => onFix(section)}>
                      Fix this
                    </Button>
                  ) : null}
                </li>
              );
            })}
          </ul>
          <h4 className="pt-2 text-sm font-semibold">PDF preflight</h4>
          <ul className="text-sm">
            {analysis.preflight.map((item) => (
              <li key={item.id}>{statusLabel(item.status)} {item.title} — {item.detail}</li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
