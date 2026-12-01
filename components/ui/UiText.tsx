"use client";

import { useUiLabels } from "@/components/ui/UiLabelsProvider";
import type { Locale } from "@/lib/types";
import type { UiLabelKey } from "@/lib/uiLabels";

/** One CMS label (Global Settings → Buttons & Labels) as text, usable from server and client components alike. */
export function UiText({ k, locale }: { k: UiLabelKey; locale: Locale }) {
  return <>{useUiLabels()[k][locale]}</>;
}
