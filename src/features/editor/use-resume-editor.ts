"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { saveResume } from "@/features/resumes/actions";
import { isGuestResume, saveLocalResume } from "@/lib/storage/local-resumes";
import type { EditorSnapshot } from "@/features/editor/factories";
import type { Resume, ResumeContent, ResumeDesign, SectionKey } from "@/types/resume";

export type SaveStatus = "saved" | "saving" | "unsaved" | "error";

const HISTORY_LIMIT = 50;
const HISTORY_DELAY = 450;
const AUTOSAVE_DELAY = 1400;

export function useResumeEditor(initial: Resume) {
  const [title, setTitleState] = useState(initial.title);
  const [content, setContentState] = useState(initial.content);
  const [design, setDesignState] = useState(initial.design);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("saved");
  const [lastSavedAt, setLastSavedAt] = useState<Date>(new Date(initial.updatedAt));
  const [saveError, setSaveError] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<SectionKey>("personal");
  const [previewMode, setPreviewMode] = useState(false);
  const [fullScreen, setFullScreen] = useState(false);
  const [revision, setRevision] = useState(0);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  const snapshot: EditorSnapshot = useMemo(
    () => ({ title, content, design }),
    [title, content, design],
  );

  const snapshotRef = useRef(snapshot);
  const historyRef = useRef<EditorSnapshot[]>([structuredClone(snapshot)]);
  const historyIndexRef = useRef(0);
  const historyTimer = useRef<number | null>(null);
  const saveTimer = useRef<number | null>(null);
  const skipHistoryRef = useRef(false);
  const dirtyRef = useRef(false);
  const initialId = initial.id;
  const guest = isGuestResume(initial);

  useEffect(() => {
    snapshotRef.current = snapshot;
  }, [snapshot]);

  const refreshHistoryFlags = useCallback(() => {
    setCanUndo(historyIndexRef.current > 0);
    setCanRedo(historyIndexRef.current < historyRef.current.length - 1);
  }, []);

  const persist = useCallback(async () => {
    const current = snapshotRef.current;
    setSaveStatus("saving");
    setSaveError(null);
    const result = guest
      ? saveLocalResume({
          id: initialId,
          title: current.title,
          content: current.content,
          design: current.design,
        })
      : await saveResume({
          id: initialId,
          title: current.title,
          content: current.content,
          design: current.design,
        });

    if (result.error) {
      dirtyRef.current = true;
      setSaveStatus("error");
      setSaveError(result.error);
      return;
    }

    dirtyRef.current = false;
    setSaveStatus("saved");
    setLastSavedAt(result.savedAt ? new Date(result.savedAt) : new Date());
  }, [guest, initialId]);

  const scheduleSave = useCallback(() => {
    dirtyRef.current = true;
    setSaveStatus("unsaved");
    if (saveTimer.current) {
      window.clearTimeout(saveTimer.current);
    }
    saveTimer.current = window.setTimeout(() => {
      void persist();
    }, AUTOSAVE_DELAY);
  }, [persist]);

  const pushHistory = useCallback(() => {
    if (skipHistoryRef.current) {
      skipHistoryRef.current = false;
      return;
    }
    const nextSnap = structuredClone(snapshotRef.current);
    const truncated = historyRef.current.slice(0, historyIndexRef.current + 1);
    const last = truncated[truncated.length - 1];
    if (last && JSON.stringify(last) === JSON.stringify(nextSnap)) {
      return;
    }
    truncated.push(nextSnap);
    if (truncated.length > HISTORY_LIMIT) {
      truncated.shift();
    }
    historyRef.current = truncated;
    historyIndexRef.current = truncated.length - 1;
    refreshHistoryFlags();
  }, [refreshHistoryFlags]);

  const scheduleHistory = useCallback(() => {
    if (historyTimer.current) {
      window.clearTimeout(historyTimer.current);
    }
    historyTimer.current = window.setTimeout(pushHistory, HISTORY_DELAY);
  }, [pushHistory]);

  const applyExternalSnapshot = useCallback(
    (next: EditorSnapshot) => {
      skipHistoryRef.current = true;
      setTitleState(next.title);
      setContentState(next.content);
      setDesignState(next.design);
      setRevision((value) => value + 1);
      refreshHistoryFlags();
    },
    [refreshHistoryFlags],
  );

  const setTitle = useCallback(
    (value: string) => {
      setTitleState(value);
      scheduleHistory();
      scheduleSave();
    },
    [scheduleHistory, scheduleSave],
  );

  const setContent = useCallback(
    (updater: ResumeContent | ((prev: ResumeContent) => ResumeContent)) => {
      setContentState((prev) => (typeof updater === "function" ? updater(prev) : updater));
      scheduleHistory();
      scheduleSave();
    },
    [scheduleHistory, scheduleSave],
  );

  const setDesign = useCallback(
    (updater: ResumeDesign | ((prev: ResumeDesign) => ResumeDesign)) => {
      setDesignState((prev) => (typeof updater === "function" ? updater(prev) : updater));
      scheduleHistory();
      scheduleSave();
    },
    [scheduleHistory, scheduleSave],
  );

  const undo = useCallback(() => {
    if (historyIndexRef.current === 0) {
      return;
    }
    historyIndexRef.current -= 1;
    const next = historyRef.current[historyIndexRef.current];
    if (next) {
      applyExternalSnapshot(structuredClone(next));
      scheduleSave();
    }
  }, [applyExternalSnapshot, scheduleSave]);

  const redo = useCallback(() => {
    if (historyIndexRef.current >= historyRef.current.length - 1) {
      return;
    }
    historyIndexRef.current += 1;
    const next = historyRef.current[historyIndexRef.current];
    if (next) {
      applyExternalSnapshot(structuredClone(next));
      scheduleSave();
    }
  }, [applyExternalSnapshot, scheduleSave]);

  const saveNow = useCallback(async () => {
    if (saveTimer.current) {
      window.clearTimeout(saveTimer.current);
    }
    await persist();
  }, [persist]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const modifier = event.metaKey || event.ctrlKey;
      if (!modifier) return;

      if (event.key.toLowerCase() === "s") {
        event.preventDefault();
        void saveNow();
      }
      if (event.key.toLowerCase() === "z" && !event.shiftKey) {
        event.preventDefault();
        undo();
      }
      if (event.key.toLowerCase() === "y" || (event.key.toLowerCase() === "z" && event.shiftKey)) {
        event.preventDefault();
        redo();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [redo, saveNow, undo]);

  useEffect(() => {
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!dirtyRef.current) {
        return;
      }
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, []);

  useEffect(() => {
    return () => {
      if (historyTimer.current) window.clearTimeout(historyTimer.current);
      if (saveTimer.current) window.clearTimeout(saveTimer.current);
    };
  }, []);

  const resume = useMemo<Resume>(
    () => ({
      ...initial,
      title,
      content,
      design,
    }),
    [initial, title, content, design],
  );

  return {
    resume,
    title,
    content,
    design,
    setTitle,
    setContent,
    setDesign,
    saveStatus,
    lastSavedAt,
    saveError,
    activeSection,
    setActiveSection,
    previewMode,
    setPreviewMode,
    fullScreen,
    setFullScreen,
    revision,
    canUndo,
    canRedo,
    undo,
    redo,
    saveNow,
    isDirty: saveStatus === "unsaved" || saveStatus === "saving" || saveStatus === "error",
  };
}
