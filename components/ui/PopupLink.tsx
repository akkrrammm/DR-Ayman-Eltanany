"use client";

import type { ReactNode } from "react";

/**
 * A card link to an item's own page that opens the item's pop-up on a plain
 * click — so visitors keep the pop-up, while search engines, new-tab clicks
 * and visitors without JavaScript get a real page.
 */
export function PopupLink({ href, onOpen, className, children }: { href: string; onOpen: () => void; className?: string; children: ReactNode }) {
  return (
    <a
      href={href}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        onOpen();
      }}
      aria-haspopup="dialog"
      className={className}
    >
      {children}
    </a>
  );
}
