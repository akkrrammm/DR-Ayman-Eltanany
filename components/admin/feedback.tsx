"use client";

import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Toasts: one clear confirmation (or error) after every save, delete and
// upload, instead of the admin guessing whether something worked.
// ---------------------------------------------------------------------------

type ToastTone = "success" | "error" | "info";
interface Toast {
  id: number;
  tone: ToastTone;
  title: string;
  detail?: string;
}

interface FeedbackApi {
  toast: (tone: ToastTone, title: string, detail?: string) => void;
  /** Registers a form with unsaved changes; returns an unregister function. */
  setDirty: (key: string, dirty: boolean) => void;
  /** Asks before discarding unsaved changes; true = go ahead. */
  confirmDiscard: () => boolean;
}

const FeedbackContext = createContext<FeedbackApi | null>(null);

export const UNSAVED_MESSAGE = "You have unsaved changes. Are you sure you want to leave?";

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(1);
  const dirtyForms = useRef(new Set<string>());

  const toast = useCallback((tone: ToastTone, title: string, detail?: string) => {
    const id = nextId.current++;
    setToasts((prev) => [...prev, { id, tone, title, detail }]);
    window.setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), tone === "error" ? 9000 : 4000);
  }, []);

  const setDirty = useCallback((key: string, dirty: boolean) => {
    if (dirty) dirtyForms.current.add(key);
    else dirtyForms.current.delete(key);
  }, []);

  const confirmDiscard = useCallback(() => dirtyForms.current.size === 0 || window.confirm(UNSAVED_MESSAGE), []);

  // Leaving the CMS (closing the tab, reloading, typing a URL).
  useEffect(() => {
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      if (dirtyForms.current.size === 0) return;
      event.preventDefault();
      event.returnValue = UNSAVED_MESSAGE;
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, []);

  // Moving to another CMS screen through any link (sidebar, breadcrumbs,
  // dashboard tiles): asked in the capture phase, before Next navigates.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (dirtyForms.current.size === 0 || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor || anchor.target === "_blank") return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || (url.pathname === window.location.pathname && url.hash)) return;
      if (window.confirm(UNSAVED_MESSAGE)) {
        dirtyForms.current.clear();
        return;
      }
      event.preventDefault();
      event.stopPropagation();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  const api = useMemo(() => ({ toast, setDirty, confirmDiscard }), [toast, setDirty, confirmDiscard]);

  return (
    <FeedbackContext.Provider value={api}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-4 z-[120] flex flex-col items-end gap-2 sm:inset-x-auto sm:end-6">
        {toasts.map((t) => (
          <div
            key={t.id}
            role={t.tone === "error" ? "alert" : "status"}
            className={cn(
              "pointer-events-auto w-full max-w-sm rounded-2xl px-4 py-3 text-sm shadow-glass-lg ring-1",
              t.tone === "success" && "bg-brand-navy text-white ring-white/10",
              t.tone === "error" && "bg-white text-danger ring-danger/30",
              t.tone === "info" && "bg-white text-brand-ink ring-brand-line"
            )}
          >
            <p className="font-semibold">
              {t.tone === "success" ? "✓ " : t.tone === "error" ? "⚠ " : ""}
              {t.title}
            </p>
            {t.detail && <p className={cn("mt-0.5 text-xs", t.tone === "success" ? "text-white/75" : "text-brand-muted")}>{t.detail}</p>}
          </div>
        ))}
      </div>
    </FeedbackContext.Provider>
  );
}

const fallbackApi: FeedbackApi = {
  toast: (tone, title, detail) => (tone === "error" ? window.alert(`${title}${detail ? `\n${detail}` : ""}`) : undefined),
  setDirty: () => {},
  confirmDiscard: () => true,
};

export function useFeedback(): FeedbackApi {
  return useContext(FeedbackContext) ?? fallbackApi;
}

/** Marks this form as having unsaved changes while `dirty` is true (and clears it on unmount). */
export function useUnsavedChanges(dirty: boolean) {
  const { setDirty } = useFeedback();
  const key = useId();
  useEffect(() => {
    setDirty(key, dirty);
    return () => setDirty(key, false);
  }, [dirty, key, setDirty]);
}

/** Shown after every successful save: changes reach the live site after the automatic rebuild. */
export const LIVE_SOON = "The live site updates in a few minutes.";
