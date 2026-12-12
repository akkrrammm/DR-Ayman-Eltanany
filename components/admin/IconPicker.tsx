"use client";

import { Icon, type IconName } from "@/components/icons/Icon";
import { cn } from "@/lib/utils";

/** The site's own icon set, grouped by what each group is meant for. */
export const ICON_SETS = {
  medical: ["knee", "hip", "shoulder", "joint", "sports", "arthroscopy", "spine", "neck", "bone", "fracture"],
  stats: ["experience", "procedures", "patients", "cases"],
  trust: ["experience", "patient", "technique", "plan", "safety", "graduation", "hospital", "procedures"],
  general: ["check", "user", "quote", "clock", "map-pin", "phone", "mail"],
} satisfies Record<string, IconName[]>;

const ICON_LABELS: Partial<Record<IconName, string>> = {
  "map-pin": "Location",
  arthroscopy: "Arthroscopy",
  experience: "Experience",
  procedures: "Procedures",
  patients: "Patients",
  cases: "Cases",
  patient: "Patient care",
  technique: "Technique",
  plan: "Plan",
  safety: "Safety",
  bone: "Bone",
  fracture: "Fracture",
  graduation: "Education",
  hospital: "Hospital",
};

const nameOf = (icon: IconName) => ICON_LABELS[icon] ?? icon.charAt(0).toUpperCase() + icon.slice(1);

/**
 * Pick an icon by looking at it — no SVG code, no names to remember. Only
 * the site's own line icons are offered, so every choice matches the design.
 */
export function IconPicker({
  label,
  value,
  onChange,
  options,
  allowNone = false,
}: {
  label: string;
  value: string | null | undefined;
  onChange: (icon: string | null) => void;
  options: IconName[];
  allowNone?: boolean;
}) {
  return (
    <fieldset>
      <legend className="mb-1.5 block text-sm font-semibold text-brand-ink">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {allowNone && (
          <button
            type="button"
            onClick={() => onChange(null)}
            aria-pressed={!value}
            className={cn(
              "flex h-16 w-16 flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-semibold",
              !value ? "bg-brand-navy text-white" : "glass-panel text-brand-muted hover:text-brand-ink"
            )}
          >
            None
          </button>
        )}
        {options.map((icon) => {
          const active = value === icon;
          return (
            <button
              key={icon}
              type="button"
              onClick={() => onChange(icon)}
              aria-pressed={active}
              title={nameOf(icon)}
              className={cn(
                "flex h-16 w-16 flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-semibold transition-colors",
                active ? "bg-brand-navy text-white shadow-glass" : "glass-panel text-brand-ink-soft hover:text-brand-accent-strong"
              )}
            >
              <Icon name={icon} className="h-6 w-6" aria-hidden="true" />
              <span className="max-w-full truncate px-1">{nameOf(icon)}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
