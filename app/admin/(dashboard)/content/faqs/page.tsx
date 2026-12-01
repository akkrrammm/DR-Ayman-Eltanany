"use client";

import { getAdminFaqs } from "@/lib/cms/adminQueries";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { CollectionManager, type FieldConfig } from "@/components/admin/CollectionManager";

const fields: FieldConfig[] = [
  { key: "question", label: "Question", type: "text", bilingual: true, required: true },
  { key: "answer", label: "Answer", type: "textarea", bilingual: true, required: true },
];

export default function AdminFaqsPage() {
  const rows = useAdminData(getAdminFaqs);
  if (rows === undefined) return <AdminLoading />;
  return (
    <CollectionManager
      table="faqs"
      title="FAQs"
      description="The Home page's FAQ, in this order. Every visible FAQ is shown, split into two columns."
      fields={fields}
      rows={rows}
      titleField="question"
      emptyRow={{ is_active: true }}
    />
  );
}
