import { Fragment, type ReactNode } from "react";
import type { RichNode } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Renders a CMS rich-text document (Tiptap JSON) as React elements — never
 * as HTML, so nothing an editor types can inject markup or scripts. Only the
 * node and mark types the CMS editor can produce are drawn; anything else
 * falls back to its plain children. Links and images must use http(s),
 * mailto, tel or site-relative URLs.
 */
export function RichText({ doc, className }: { doc: RichNode | null | undefined; className?: string }) {
  if (!doc) return null;
  return <div className={cn("rich-text space-y-4 text-base leading-relaxed text-brand-ink-soft", className)}>{renderChildren(doc)}</div>;
}

function safeHref(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const href = value.trim();
  if (/^(https?:|mailto:|tel:)/i.test(href) || href.startsWith("/") || href.startsWith("#")) return href;
  return null;
}

function safeSrc(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const src = value.trim();
  return /^https?:\/\//i.test(src) || (src.startsWith("/") && !src.startsWith("//")) ? src : null;
}

function renderChildren(node: RichNode): ReactNode {
  return (node.content ?? []).map((child, index) => <Fragment key={index}>{renderNode(child)}</Fragment>);
}

function renderText(node: RichNode): ReactNode {
  let out: ReactNode = node.text ?? "";
  for (const mark of node.marks ?? []) {
    switch (mark.type) {
      case "bold":
        out = <strong className="font-semibold text-brand-ink">{out}</strong>;
        break;
      case "italic":
        out = <em>{out}</em>;
        break;
      case "strike":
        out = <s>{out}</s>;
        break;
      case "underline":
        out = <u>{out}</u>;
        break;
      case "code":
        out = <code className="rounded bg-surface-alt px-1 py-0.5 text-[0.9em]">{out}</code>;
        break;
      case "link": {
        const href = safeHref(mark.attrs?.href);
        if (href) {
          const external = /^https?:/i.test(href);
          out = (
            <a
              href={href}
              className="font-semibold text-brand-accent-strong underline underline-offset-2 hover:text-brand-navy"
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {out}
            </a>
          );
        }
        break;
      }
    }
  }
  return out;
}

function renderNode(node: RichNode): ReactNode {
  switch (node.type) {
    case "text":
      return renderText(node);
    case "paragraph":
      return node.content?.length ? <p>{renderChildren(node)}</p> : null;
    case "heading": {
      const level = Number(node.attrs?.level);
      if (level <= 2) return <h2 className="pt-2 text-xl font-bold text-brand-navy sm:text-2xl">{renderChildren(node)}</h2>;
      if (level === 3) return <h3 className="pt-1 text-lg font-bold text-brand-navy">{renderChildren(node)}</h3>;
      return <h4 className="text-base font-bold text-brand-navy">{renderChildren(node)}</h4>;
    }
    case "bulletList":
      return <ul className="list-disc space-y-2 ps-6 marker:text-brand-accent">{renderChildren(node)}</ul>;
    case "orderedList":
      return <ol className="list-decimal space-y-2 ps-6 marker:font-semibold marker:text-brand-accent-strong">{renderChildren(node)}</ol>;
    case "listItem":
      return <li className="[&>p]:inline">{renderChildren(node)}</li>;
    case "blockquote":
      return <blockquote className="border-s-4 border-brand-accent/60 ps-4 italic text-brand-ink">{renderChildren(node)}</blockquote>;
    case "hardBreak":
      return <br />;
    case "horizontalRule":
      return <hr className="border-brand-line" />;
    case "image": {
      const src = safeSrc(node.attrs?.src);
      if (!src) return null;
      const alt = typeof node.attrs?.alt === "string" ? node.attrs.alt : "";
      // eslint-disable-next-line @next/next/no-img-element -- arbitrary CMS image inside article text, sized by its container
      return <img src={src} alt={alt} loading="lazy" className="my-2 w-full rounded-2xl object-cover" />;
    }
    default:
      return renderChildren(node);
  }
}
