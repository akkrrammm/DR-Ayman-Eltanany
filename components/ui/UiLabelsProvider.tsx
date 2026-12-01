"use client";

import { createContext, useContext, type ReactNode } from "react";
import { UI_LABEL_DEFAULTS, type UiLabels } from "@/lib/uiLabels";

const UiLabelsContext = createContext<UiLabels>(UI_LABEL_DEFAULTS);

/** Supplies the CMS's Buttons & Labels to every client component on the public site. */
export function UiLabelsProvider({ labels, children }: { labels: UiLabels; children: ReactNode }) {
  return <UiLabelsContext.Provider value={labels}>{children}</UiLabelsContext.Provider>;
}

/** Outside the provider (e.g. the CMS's own previews) this returns the bundled defaults. */
export function useUiLabels(): UiLabels {
  return useContext(UiLabelsContext);
}
