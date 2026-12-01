import type { FieldConfig } from "@/components/admin/CollectionManager";
import { ICON_SETS } from "@/components/admin/IconPicker";

export const trustPointFields: FieldConfig[] = [
  { key: "icon", label: "Icon", type: "icon", iconOptions: [...ICON_SETS.trust, ...ICON_SETS.medical, ...ICON_SETS.general], required: true },
  { key: "title", label: "Title", type: "text", bilingual: true, required: true },
  { key: "description", label: "Description", type: "textarea", bilingual: true },
];
