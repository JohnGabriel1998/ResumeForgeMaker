"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { SectionNav } from "@/components/editor/section-nav";
import { SectionForm } from "@/components/editor/section-form";
import { DesignPanel } from "@/components/editor/design-panel";
import { EditorToolbar } from "@/components/editor/editor-toolbar";
import { PublishDialog } from "@/components/editor/publish-dialog";
import { AnalysisPanel } from "@/components/editor/analysis-panel";
import { WizardBar } from "@/components/editor/wizard-bar";
import { ResumePreview } from "@/components/resume/resume-preview";
import { ResumeRenderer } from "@/components/resume/resume-renderer";
import { ResumeExportSurface } from "@/components/resume/resume-export-surface";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useResumeEditor } from "@/features/editor/use-resume-editor";
import { completionPercent } from "@/features/analysis";
import { getWizardSteps, type WizardStepId } from "@/features/editor/wizard";
import { getTemplateSectionOrder, withTemplateContent } from "@/lib/resume/defaults";
import { downloadResumePdf } from "@/lib/pdf/print";
import { SECTION_LABELS } from "@/lib/resume/sections";
import type { Resume, SectionKey } from "@/types/resume";

export function EditorShell({ initial, guided = false }: { initial: Resume; guided?: boolean }) {
  const editor = useResumeEditor(initial);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const isTablet = useMediaQuery("(min-width: 768px)");
  const [publishOpen, setPublishOpen] = useState(false);
  const [designOpen, setDesignOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(guided || initial.design.template === "japan-resume");
  const [stepId, setStepId] = useState<WizardStepId>("personal");
  const [mobileTab, setMobileTab] = useState("edit");
  const [desktopPanel, setDesktopPanel] = useState("design");
  const templateRef = useRef(editor.design.template);

  const resumeForPreview = editor.resume;
  const percent = useMemo(() => completionPercent(editor.content).percent, [editor.content]);
  const wizardSteps = getWizardSteps(editor.design.template);
  const isJapanResume = editor.design.template === "japan-resume";
  const step = wizardSteps.find((item) => item.id === stepId) ?? wizardSteps[0];

  useEffect(() => {
    if (initial.design.template !== "japan-resume") return;
    const desired = getTemplateSectionOrder("japan-resume");
    if (initial.content.sectionOrder.join() === desired.join()) return;
    editor.setContent((prev) => ({ ...prev, sectionOrder: desired }));
    // Align existing Japan Resume documents with the guided section order once on open.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount only
  }, []);

  useEffect(() => {
    const template = editor.design.template;
    if (templateRef.current === template) return;
    templateRef.current = template;
    editor.setContent((prev) => withTemplateContent(template, prev));
    if (template === "japan-resume") {
      setGuideOpen(true);
      setStepId("personal");
    }
  }, [editor.design.template, editor.setContent]);

  useEffect(() => {
    if (!wizardSteps.some((item) => item.id === stepId)) {
      setStepId(wizardSteps[0].id);
    }
  }, [wizardSteps, stepId]);

  const goStep = (id: WizardStepId) => {
    const next = wizardSteps.find((item) => item.id === id);
    setStepId(id);
    if (next?.section || next?.sections?.length) {
      editor.setActiveSection(next.section ?? next.sections?.[0] ?? "personal");
      setMobileTab("edit");
      setDesktopPanel("design");
    }
    if (next?.panel === "analysis") {
      setMobileTab("analysis");
      setDesktopPanel("analysis");
    }
    if (next?.panel === "preview") {
      setMobileTab("preview");
    }
  };

  const stepIndex = wizardSteps.findIndex((item) => item.id === stepId);

  const goNext = () => {
    if (stepIndex >= wizardSteps.length - 1) {
      setGuideOpen(false);
      setDesktopPanel("analysis");
      setMobileTab("analysis");
      return;
    }
    const next = wizardSteps[stepIndex + 1];
    if (next) goStep(next.id);
    void editor.saveNow();
  };

  const goPrev = () => {
    const prev = wizardSteps[stepIndex - 1];
    if (prev) goStep(prev.id);
  };

  const downloadPdf = () => {
    void downloadResumePdf(editor.content.personal.fullName || editor.title);
  };

  const fixSection = (section: SectionKey) => {
    editor.setActiveSection(section);
    setMobileTab("edit");
    setDesktopPanel("design");
    setGuideOpen(false);
    window.requestAnimationFrame(() => {
      document.getElementById(`section-form-${section}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const personalMode =
    !guideOpen || !isJapanResume ? "all" : stepId === "title" ? "position" : stepId === "personal" ? "basic" : "all";

  let formPanel: ReactNode;
  if (guideOpen && step?.panel === "preview") {
    formPanel = (
      <div className="grid gap-3">
        <h2 className="text-sm font-semibold">PDFプレビュー → ダウンロード</h2>
        <p className="text-sm text-muted-foreground">
          Check the live preview. When the layout looks right, download the PDF.
        </p>
        <Button type="button" size="sm" onClick={downloadPdf}>
          Download PDF
        </Button>
      </div>
    );
  } else if (guideOpen && step?.sections?.length) {
    formPanel = (
      <div className="grid gap-6">
        <div>
          <h2 className="text-sm font-semibold">{step.label}</h2>
          {step.hint ? <p className="text-xs text-muted-foreground">{step.hint}</p> : null}
        </div>
        {step.sections.map((key) => (
          <div key={key} id={`section-form-${key}`}>
            <h3 className="mb-3 text-sm font-semibold">{SECTION_LABELS[key]}</h3>
            <SectionForm
              section={key}
              content={editor.content}
              revision={editor.revision}
              onChange={editor.setContent}
            />
          </div>
        ))}
      </div>
    );
  } else {
    formPanel = (
      <div id={`section-form-${editor.activeSection}`}>
        <h2 className="mb-3 text-sm font-semibold">
          {guideOpen && step
            ? step.hint
              ? `${step.label} — ${step.hint}`
              : step.label
            : SECTION_LABELS[editor.activeSection]}
        </h2>
        <SectionForm
          section={editor.activeSection}
          content={editor.content}
          revision={editor.revision}
          onChange={editor.setContent}
          personalMode={personalMode}
        />
      </div>
    );
  }

  const analysis = (
    <AnalysisPanel
      resume={resumeForPreview}
      focus={guideOpen && step?.panel === "analysis" ? step.id : "analysis"}
      onChange={editor.setContent}
      onFix={fixSection}
      onAcceptSummary={(next) => editor.setContent((prev) => ({ ...prev, summary: next }))}
    />
  );

  const toolbar = (
    <EditorToolbar
      editor={editor}
      completion={percent}
      onPublish={() => setPublishOpen(true)}
      onAnalyze={() => {
        setMobileTab("analysis");
        setDesktopPanel("analysis");
        setGuideOpen(true);
        goStep("review");
      }}
    />
  );

  const wizard = guideOpen ? (
    <WizardBar
      steps={wizardSteps}
      stepId={stepId}
      percent={percent}
      onSelect={goStep}
      onPrev={goPrev}
      onNext={goNext}
      onSkip={goNext}
      onExit={() => setGuideOpen(false)}
      onPreview={() => editor.setPreviewMode(true)}
      onSave={() => void editor.saveNow()}
      onDownload={downloadPdf}
    />
  ) : null;

  let workspace: ReactNode;

  if (editor.previewMode || editor.fullScreen) {
    workspace = (
      <div className="flex min-h-screen flex-col bg-stone-100">
        {toolbar}
        <div className="flex-1 overflow-auto py-8">
          <div className="mx-auto w-fit">
            <ResumeRenderer resume={resumeForPreview} />
          </div>
        </div>
      </div>
    );
  } else if (!isTablet) {
    workspace = (
      <div className="flex min-h-screen flex-col bg-background">
        {toolbar}
        {wizard}
        <Tabs value={mobileTab} onValueChange={setMobileTab} className="flex min-h-0 flex-1 flex-col">
          <div className="border-b px-3 py-2">
            <TabsList className="w-full">
              <TabsTrigger value="edit">Edit</TabsTrigger>
              <TabsTrigger value="preview">Preview</TabsTrigger>
              <TabsTrigger value="design">Design</TabsTrigger>
              <TabsTrigger value="analysis">Analysis</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="edit" className="min-h-0 overflow-auto p-4">
            <SectionNav
              content={editor.content}
              activeSection={editor.activeSection}
              onSelect={editor.setActiveSection}
              onChange={editor.setContent}
            />
            <div className="mt-4">{formPanel}</div>
          </TabsContent>
          <TabsContent value="preview" className="min-h-0 overflow-auto bg-stone-100 p-4">
            <ResumePreview resume={resumeForPreview} scale={0.48} />
          </TabsContent>
          <TabsContent value="design" className="min-h-0 overflow-auto p-4">
            <DesignPanel design={editor.design} onChange={editor.setDesign} />
          </TabsContent>
          <TabsContent value="analysis" className="min-h-0 overflow-auto p-4">
            {analysis}
          </TabsContent>
        </Tabs>
      </div>
    );
  } else {
    workspace = (
      <div className="flex h-screen flex-col bg-background">
        {toolbar}
        {wizard}
        <div className="grid min-h-0 flex-1 grid-cols-[320px_minmax(0,1fr)] lg:grid-cols-[340px_minmax(0,1fr)_320px]">
          <aside className="flex min-h-0 flex-col border-r">
            <div className="border-b px-4 py-3">
              <h2 className="text-sm font-semibold">Resume sections</h2>
              <p className="text-xs text-muted-foreground">Drag to reorder. Hide sections you do not need.</p>
            </div>
            <ScrollArea className="h-full min-h-0 flex-1 p-3">
              <SectionNav
                content={editor.content}
                activeSection={editor.activeSection}
                onSelect={editor.setActiveSection}
                onChange={editor.setContent}
              />
            </ScrollArea>
            <div className="min-h-0 flex-1 overflow-auto border-t p-4">{formPanel}</div>
          </aside>
          <main className="min-h-0 overflow-auto bg-stone-100 py-6">
            <ResumePreview resume={resumeForPreview} scale={isDesktop ? 0.72 : 0.58} />
          </main>
          {isDesktop ? (
            <aside className="min-h-0 overflow-auto border-l p-4">
              <Tabs value={desktopPanel} onValueChange={setDesktopPanel}>
                <TabsList className="mb-4 w-full">
                  <TabsTrigger value="design">Design</TabsTrigger>
                  <TabsTrigger value="analysis">Analysis</TabsTrigger>
                </TabsList>
                {desktopPanel === "design" ? (
                  <DesignPanel design={editor.design} onChange={editor.setDesign} />
                ) : (
                  analysis
                )}
              </Tabs>
            </aside>
          ) : (
            <Sheet open={designOpen} onOpenChange={setDesignOpen}>
              <button
                type="button"
                className="fixed right-4 bottom-4 z-30 rounded-full bg-foreground px-4 py-2 text-sm text-background shadow-lg"
                onClick={() => setDesignOpen(true)}
              >
                Design
              </button>
              <SheetContent side="right" className="w-[320px] overflow-auto">
                <SheetHeader>
                  <SheetTitle>Design and analysis</SheetTitle>
                </SheetHeader>
                <div className="px-4 pb-8">
                  <Tabs defaultValue="design">
                    <TabsList className="mb-4 w-full">
                      <TabsTrigger value="design">Design</TabsTrigger>
                      <TabsTrigger value="analysis">Analysis</TabsTrigger>
                    </TabsList>
                    <TabsContent value="design">
                      <DesignPanel design={editor.design} onChange={editor.setDesign} />
                    </TabsContent>
                    <TabsContent value="analysis">{analysis}</TabsContent>
                  </Tabs>
                </div>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      <ResumeExportSurface resume={resumeForPreview} />
      {workspace}
      <PublishDialog resume={resumeForPreview} open={publishOpen} onOpenChange={setPublishOpen} />
    </>
  );
}
