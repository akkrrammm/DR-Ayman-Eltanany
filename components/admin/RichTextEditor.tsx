"use client";

import { useState } from "react";
import { useEditor, EditorContent, type JSONContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import { MediaPicker } from "@/components/admin/MediaPicker";
import { resolveMediaUrl, type MediaRow } from "@/lib/cms/media";
import { cn } from "@/lib/utils";

interface RichTextEditorProps {
  value: JSONContent | null;
  onChange: (doc: JSONContent) => void;
  dir?: "ltr" | "rtl";
}

const toolbarButton = "rounded-lg px-2.5 py-1.5 text-xs font-semibold text-brand-ink-soft hover:bg-white/60 hover:text-brand-ink disabled:opacity-40";

/**
 * The article body editor — formatted writing without any HTML. It produces
 * Tiptap's JSON document format (stored in articles.content_en /
 * content_ar), which the website renders with an allow-list of elements
 * (components/ui/RichText.tsx), so nothing typed here can inject markup.
 */
export function RichTextEditor({ value, onChange, dir = "ltr" }: RichTextEditorProps) {
  const [pickingImage, setPickingImage] = useState(false);
  const editor = useEditor({
    immediatelyRender: false,
    // Re-render on every change so the toolbar shows which formats are active.
    shouldRerenderOnTransaction: true,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        codeBlock: false,
        code: false,
        link: { openOnClick: false, autolink: true, protocols: ["http", "https", "mailto", "tel"] },
      }),
      Image.configure({ inline: false }),
      Placeholder.configure({ placeholder: dir === "rtl" ? "اكتب المقال…" : "Write the article…" }),
    ],
    content: value ?? "",
    onUpdate: ({ editor }) => onChange(editor.getJSON()),
    editorProps: {
      attributes: {
        class: "prose-admin min-h-[260px] px-4 py-3 text-sm text-brand-ink outline-none",
        dir,
      },
    },
  });

  if (!editor) return <div className="glass-panel min-h-[300px] animate-pulse rounded-xl" aria-busy="true" />;

  const state = {
    bold: editor.isActive("bold"),
    italic: editor.isActive("italic"),
    underline: editor.isActive("underline"),
    h2: editor.isActive("heading", { level: 2 }),
    h3: editor.isActive("heading", { level: 3 }),
    bullet: editor.isActive("bulletList"),
    ordered: editor.isActive("orderedList"),
    quote: editor.isActive("blockquote"),
    link: editor.isActive("link"),
  };


  const button = (label: string, active: boolean, run: () => void, title?: string) => (
    <button
      type="button"
      // Keep the cursor and selection in the text: a toolbar click never takes focus from the editor.
      onMouseDown={(event) => event.preventDefault()}
      onClick={run}
      aria-pressed={active}
      title={title ?? label}
      className={cn(toolbarButton, active && "bg-white/80 text-brand-navy")}
    >
      {label}
    </button>
  );

  function addLink() {
    const current = editor!.getAttributes("link").href as string | undefined;
    const url = window.prompt("Link address (https://…, mailto:… or a site path like /en/contact)", current ?? "https://");
    if (url === null) return;
    if (!url.trim()) {
      editor!.chain().focus().unsetLink().run();
      return;
    }
    editor!.chain().focus().extendMarkRange("link").setLink({ href: url.trim() }).run();
  }

  function insertImage(media: MediaRow | null) {
    setPickingImage(false);
    const src = resolveMediaUrl(media);
    if (!src || !media) return;
    const alt = (dir === "rtl" ? media.alt_text_ar : media.alt_text_en) ?? "";
    editor!.chain().focus().setImage({ src, alt }).run();
  }

  return (
    <div className="glass-panel overflow-hidden rounded-xl">
      <div className="flex flex-wrap gap-1 border-b border-brand-line/60 p-2" dir="ltr">
        {button("Bold", state.bold, () => editor.chain().focus().toggleBold().run())}
        {button("Italic", state.italic, () => editor.chain().focus().toggleItalic().run())}
        {button("Underline", state.underline, () => editor.chain().focus().toggleUnderline().run())}
        <span className="mx-1 w-px self-stretch bg-brand-line" aria-hidden="true" />
        {button("Heading", state.h2, () => editor.chain().focus().toggleHeading({ level: 2 }).run(), "Section heading")}
        {button("Subheading", state.h3, () => editor.chain().focus().toggleHeading({ level: 3 }).run())}
        {button("• List", state.bullet, () => editor.chain().focus().toggleBulletList().run(), "Bulleted list")}
        {button("1. List", state.ordered, () => editor.chain().focus().toggleOrderedList().run(), "Numbered list")}
        {button("Quote", state.quote, () => editor.chain().focus().toggleBlockquote().run())}
        <span className="mx-1 w-px self-stretch bg-brand-line" aria-hidden="true" />
        {button(state.link ? "Edit link" : "Link", state.link, addLink)}
        {state.link && button("Remove link", false, () => editor.chain().focus().unsetLink().run())}
        {button("Image", pickingImage, () => setPickingImage((v) => !v), "Insert an image from the Media Library")}
        <span className="mx-1 w-px self-stretch bg-brand-line" aria-hidden="true" />
        {button("Undo", false, () => editor.chain().focus().undo().run())}
        {button("Redo", false, () => editor.chain().focus().redo().run())}
        {button("Clear formatting", false, () => editor.chain().focus().unsetAllMarks().clearNodes().run())}
      </div>
      {pickingImage && (
        <div className="border-b border-brand-line/60 bg-white/50 p-3">
          <MediaPicker label="Image to insert at the cursor" bucket="media" category="articles" value={null} onChange={insertImage} />
          <p className="mt-2 text-xs text-brand-muted">Its alt text comes from the Media Library (set it there, in both languages).</p>
        </div>
      )}
      <EditorContent editor={editor} />
    </div>
  );
}
